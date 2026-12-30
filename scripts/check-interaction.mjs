import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setImmediate as settle } from 'node:timers/promises';
import vm from 'node:vm';

const web = new URL('../web/', import.meta.url);
const source = file => readFileSync(new URL(file, web), 'utf8');
const data = {};
vm.runInNewContext(source('story.js'), { window: data }, { filename: 'story.js' });
const story = data.romance;
const chapter = 5;
const first = story.lines.findIndex(l => l.part === chapter);
const prompt = story.lines.findIndex(l => l.part === chapter && l.choices);
const photo = story.lines.findIndex(l => l.part === chapter && l.photo);
const calendarPhoto = story.lines.findIndex(l => l.part === chapter + 1 && l.photo);
assert.ok(first >= 0 && first < prompt && prompt < photo && story.lines[photo - 1].close);
const before = { at: prompt, answers: story.lines.slice(0, prompt).filter(l => l.choices).map(() => 0) };

// Run the real keyboard, dialogue and movement code with an in-memory journal.
async function load(code, writes) {
  function element() {
    return {
      children: [], style: {}, dataset: {},
      getBoundingClientRect() { return { left: 15, top: 10, width: 800, height: 450 }; },
      getContext() { return {}; }, setAttribute() {}, addEventListener() {}, prepend() {},
      append(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; },
      contains(child) { return this.children.includes(child); },
      focus() { document.activeElement = this; },
      click() { this.onclick({ target: this }); },
      showModal() { this.open = true; }, close() { this.open = false; },
    };
  }
  const ui = Object.fromEntries([...source('index.html').matchAll(/id="([^"]+)"/g)].map(([,id]) => [id, element()]));
  const document = {
    currentScript: { src: new URL('game.js', web).href }, body: element(),
    getElementById: id => ui[id], createElement: element, addEventListener() {},
  };
  const window = {
    romance: story, addEventListener(type, listener) { this[type] = listener; },
    gameLanguage: { t: text => text, message() {}, bind() {} },
    dateMusic: { scene() {}, chime() {} }, filmAlbum: { draw() {} },
    accountJournal: { start: async () => ({ active: false }) },
    journalStorage: { read: async () => code, write: async value => writes.push(value) },
    gameViewport: { create: (canvas, source, dock, layout) => ({
      paint() { layout({ x: 0, y: 0, w: 400, h: 225, scale: 1 }); },
    }) },
  };
  const localStorage = { getItem: () => null, setItem() {} };
  const context = vm.createContext({ window, document, URL, localStorage, location: { hostname: '' } });
  const run = filename => vm.runInContext(source(filename), context, { filename });
  run('scene.js');
  run('moments.js');
  let frame;
  window.pixelScene.paint = (g, time, place, pose) => { frame = pose; };
  window.dateMoments.paint = () => {};
  run('game.js');
  await settle();
  async function press(key, target = document.body) {
    target.focus();
    window.keydown({ key, target: document.activeElement, preventDefault() {} });
    await settle();
  }
  return {
    ui, press, position: () => [frame.x, frame.y],
    bowls: () => [frame.chapter, frame.bowlChoice], photographed: () => frame.photographed,
  };
}

for (const choice of [0, 1]) {
  const writes = [];
  const game = await load(story.encode(before), writes);
  const question = story.current(before).text;
  assert.deepEqual(game.bowls(), [6, undefined]);
  for (const key of ['e', 'q']) {
    await game.press(key);
    assert.notEqual(game.ui.words.textContent, question);
    if (key === 'e') await game.press('Escape');
    else game.ui.world.click();
    assert.equal(game.ui.words.textContent, question);
    assert.equal(writes.length, 0);
  }

  // Both outer edges of the pair are touch targets, even after viewport scaling.
  for (const x of [97,144]) {
    game.ui.world.onclick({ clientX: 2*x + 15, clientY: 2*91 + 10 });
    assert.match(game.ui.words.textContent, /^Ting!/);
    await game.press('Escape');
    assert.equal(game.ui.words.textContent, question);
  }
  assert.equal(writes.length, 0);

  // Simulate focus after tabbing to a bowl, then reload from the actual write.
  await game.press('f', game.ui.choices.children[choice]);
  const after = story.next(before, choice);
  assert.deepEqual(writes, [story.encode(after)]);
  assert.deepEqual(game.bowls(), [6, choice]);
  const { ui, press, position, bowls, photographed } = await load(writes[0], writes);
  assert.equal(ui.words.textContent, story.current(after).text);
  assert.deepEqual(bowls(), [6, choice]);
  for (let at = after.at; at <= photo; at++) await press('f');
  assert.deepEqual(bowls(), [7, choice]);

  const saved = writes.length;
  await press('j');
  assert.equal(ui['film-count'].textContent, '6 / 10 ảnh');
  ui.chapters.children[chapter].click();
  for (let at = first; at < prompt; at++) await press('f');
  assert.deepEqual(bowls(), [6, undefined], 'Replaying the question must not reveal the saved bowl');
  assert.equal(ui.speaker.textContent, story.current(before).speaker);
  assert.equal(ui.words.textContent, question, 'The saved answer must not be appended to Eden’s question');
  assert.equal(ui.choices.hidden, true);
  for (let at = prompt; at < photo - 1; at++) await press('f');
  assert.deepEqual(bowls(), [6, choice]);
  await press('d');
  const moved = position();
  assert.ok(moved[0] > 0);
  await press('f');
  assert.equal(ui.words.textContent, story.current({ ...after, at: photo }).text);
  assert.deepEqual(position(), moved, 'The photo should keep the preceding close-up position');
  assert.equal(writes.length, saved, 'Replaying a chapter must not save over the live game');

  await press('f');
  assert.deepEqual(bowls(), [7, choice]);
  for (let at = photo + 1; at < calendarPhoto; at++) {
    assert.equal(photographed(), false);
    await press('f');
  }
  assert.equal(photographed(), true);
  const restored = await load(writes.at(-1), writes);
  assert.equal(restored.photographed(), true);
  assert.deepEqual(restored.bowls(), [7, choice]);
  await restored.press('j');
  assert.equal(restored.ui['film-count'].textContent, '7 / 10 ảnh');
  restored.ui.chapters.children[chapter + 1].click();
  assert.equal(restored.photographed(), false, 'Reading the chapter again must start on the original calendar');
}
console.log('OK · Chương 6–7 · Hai lựa chọn, tương tác, tải lại và đọc lại nhật ký.');
