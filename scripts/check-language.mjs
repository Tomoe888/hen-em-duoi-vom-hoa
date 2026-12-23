// Node-only regression check. Does not connect to an account or the browser.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = name => readFileSync(new URL('../web/' + name, import.meta.url), 'utf8');
const html = source('index.html');
const markup = [...html.matchAll(/>([^<>]+)<|(?:aria-label|content|title)="([^"]+)"/g)]
  .map(m => (m[1] || m[2]).trim().replaceAll('&amp;', '&'))
  .filter(label => /[À-ÖØ-öø-ỹ]/.test(label) && !['Ngôn ngữ', 'Tiếng Việt'].includes(label));
const store = new Map();
function start(blocked = false) {
  const buttons = {};
  for (const lang of ['vi','en']) {
    assert.ok(html.includes('id="language-' + lang + '" lang="' + lang + '"'));
    buttons['language-' + lang] = { lang, setAttribute(k, v) { this[k] = v; } };
  }
  const root = {};
  const labels = markup.map(nodeValue => ({nodeValue, nodeType:3}));
  const context = vm.createContext({
    document: {
      documentElement: root, getElementById: id => buttons[id],
      querySelectorAll: () => [{childNodes:labels,getAttribute:()=>null}],
    },
    localStorage: {
      getItem(k) { if (blocked) throw Error(); return store.get(k); },
      setItem(k,v) { if (blocked) throw Error(); store.set(k,v); },
    },
  });
  context.window = context;
  for (const file of ['story.js','moments.js','english.js']) {
    vm.runInContext(source(file),context,{filename:file});
  }
  const language = context.gameLanguage;
  language.bind(() => {});
  function choose(lang) {
    buttons['language-' + lang].onclick();
    assert.equal(root.lang,lang);
    for (const b of Object.values(buttons)) assert.equal(b['aria-pressed'],String(lang===b.lang));
  }
  return {choose, labels, root, language, story:context.romance, chapters:context.dateMoments.chapters};
}

const {choose,labels,root,language,story,chapters} = start();
assert.equal(root.lang,'vi');
const status = {};
language.message(status,'Đã lưu trên máy');
choose('en');
assert.equal(status.textContent,'Saved on this device');
const checked = new Set();
function check(text) {
  const en = language.t(text);
  assert.ok(en && en !== text, 'Missing translation: ' + text);
  checked.add(text);
}
markup.forEach((label,i) => {check(label); assert.equal(labels[i].nodeValue,language.t(label));});
for (const {title,time,location} of story.scenes) [title,time,location].forEach(check);
for (const line of story.lines) {
  for (const choice of line.choices || []) check(choice);
}
for (let bits=0; bits<128; bits++) {
  let state = story.start(), count = 0;
  while (true) {
    const line = story.current(state);
    check(line.text);
    if (line.photo) count++;
    if (line.end) break;
    state = story.next(state, line.choices ? (bits >> state.answers.length) & 1 : undefined);
  }
  assert.equal(count,10);
  const code = story.encode(state);
  assert.equal(story.encode(story.decode(code)),code);
}
for (const item of chapters.flat()) {
  check(item.label);
  check(item.start.text);
  const choices = item.start.choices || [];
  choices.forEach(check);
  for (let i=0; i<Math.max(1,choices.length); i++) item.reply(i).forEach(line=>check(line.text));
}
Object.values(story.wishes).forEach(check);
assert.equal(start().root.lang,'en');
const disabled = start(true);
assert.equal(disabled.root.lang,'vi');
disabled.choose('en');
choose('vi');
assert.equal(status.textContent,'Đã lưu trên máy');
assert.deepEqual(labels.map(l=>l.nodeValue),markup);
assert.equal(start().root.lang,'vi');
console.log('PASS EN/VI',checked.size,'strings, 128 paths, 10 photos, all optional interactions, wishes, preference restore and blocked storage.');
