import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// Use the same scripts as the game, with no network, account or browser storage.
const web = new URL('../web/', import.meta.url);
const window = {};
const document = {
  createElement(tag) {
    assert.equal(tag, 'canvas');
    return makeCanvas();
  },
};
const sandbox = vm.createContext({ window, document });
for (const filename of ['story.js', 'film.js', 'lakeside.js', 'scene.js', 'guests-top.js', 'guests-bottom.js', 'wedding.js', 'music.js', 'viewport.js', 'surround.js']) {
  vm.runInContext(readFileSync(new URL(filename, web), 'utf8'), sandbox, { filename });
}
const { romance, pixelScene, weddingGuests, paintWedding, dateMusic } = window;
const { scenes, lines, wishes, current, start, next, encode, decode } = romance;
const places = ['lake', 'market', 'studio', 'stream', 'porch', 'proposal', 'wedding', 'party'];
assert.deepEqual(Array.from(scenes, s => s.place), [
  'market','lake','studio','stream','porch','market','studio','proposal','porch','wedding',
]);
assert.equal(new Set(scenes.map(s => s.title)).size, 10);
assert.equal(lines.at(-1).part, 9);
assert.equal(lines.at(-1).party, true);
assert.ok(lines.filter(l => l.ring || l.party || l.end || l.kiss).every(l => l.part === 9));
assert.equal(lines.filter(l => l.ring).length, 1);
assert.ok(lines.every(l => !l.by || Object.hasOwn(wishes, l.by)));
for (const scene of scenes) {
  assert.equal(scene.lines.filter(l => l.photo).length, 1);
  for (const key of ['location', 'title', 'time']) assert.ok(scene[key].trim());
  for (const speaker of ['Elysia', 'Eden']) {
    assert.ok(scene.lines.some(line => line.speaker === speaker), scene.title + ' lacks ' + speaker);
  }
}
const decisionCount = lines.filter(l => l.choices).length;
assert.equal(decisionCount, 7);
assert.equal(lines.filter(l => l.end).length, 1);
assert.equal(lines.at(-1).end, true);
assert.equal(encode(start()), 'HEVH2-0-');
for (const invalid of [null, 0, {}, '', 'HEVH1-71-0000', 'NCH2-10-1----0', 'HEVH2--1-', 'HEVH2-00-',
  'HEVH2-0-0', 'HEVH2-0-2', 'HEVH2-0-11111', 'HEVH2-999-1111111', 'HEVH2-0- extra']) {
  assert.equal(decode(invalid), null, String(invalid));
}

// Continue each path from a freshly decoded save at every line, including the
// prompts themselves and the very first line immediately after each decision.
const endings = new Set();
const transcripts = new Set();
for (let mask = 0; mask < 2 ** decisionCount; mask++) {
  const path = mask.toString(2).padStart(decisionCount, '0');
  let state = start();
  let decisions = 0;
  const transcript = [];
  for (let at = 0; at < lines.length; at++) {
    const code = 'HEVH2-' + at + '-' + path.slice(0, decisions);
    assert.equal(encode(state), code);
    assert.deepEqual(decode(code), state);
    assert.equal(decode(code + '0'), null, 'Unexpected extra answer at ' + code);
    if (decisions) assert.equal(decode(code.slice(0, -1)), null, 'Missing answer at ' + code);
    state = decode(code);
    const line = current(state);
    assert.ok(line.text.trim(), code);
    assert.doesNotMatch(line.text, /undefined|null|\uFFFD/, code);
    transcript.push(line.text);
    if (line.end) {
      assert.equal(next(state), state, 'The ending must remain readable');
      assert.equal(next(state, 1), state);
    } else if (line.choices) {
      assert.equal(line.choices.length, 2);
      assert.ok(line.choices.every(text => text.trim()));
      assert.notEqual(line.choices[0], line.choices[1]);
      for (const invalid of [undefined, null, '0', -1, 2]) assert.equal(next(state, invalid), state);
      state = next(state, Number(path[decisions++]));
    } else {
      assert.equal(next(state, 0), state);
      state = next(state);
    }
  }
  assert.equal(decisions, decisionCount);
  assert.equal(state.answers.join(''), path);
  // The album uses the final answers to replay earlier lines.
  for (const [at, text] of transcript.entries()) assert.equal(current({ ...state, at }).text, text);
  const sceneText = place => transcript.filter((_, i) => scenes[lines[i].part].place === place).join(' ');
  assert.match(sceneText('wedding'), path[0] === '1' ? /trắng ngà/ : /hồng phấn/);
  assert.match(sceneText('wedding'), path[1] === '1' ? /ngón tay/ : /mặt hồ/);
  assert.match(sceneText('wedding'), path[2] === '1' ? /câu ngân/ : /nốt trầm/);
  assert.match(sceneText('market'), path[3] === '1' ? /giữ riêng/ : /đã cắt/);
  assert.match(sceneText('studio'), path[4] === '1' ? /bát cá/ : /bát mèo/);
  assert.match(sceneText('porch'), path[5] === '1' ? /thì thầm/ : /mang giày/);
  assert.match(sceneText('wedding'), path[6] === '1' ? /tóc hai đứa bạc/ : /thật lòng/);
  endings.add(encode(state));
  transcripts.add(transcript.join('\n'));
}
assert.equal(endings.size, 2 ** decisionCount);
assert.equal(transcripts.size, 2 ** decisionCount);

const guests = ['Aponia', 'Griseo', 'Hua', 'Kalpas', 'Kevin', 'Kosma', 'Mobius', 'Pardofelis', 'Sakura', 'Su', 'Vill-V'];
assert.deepEqual(Array.from(weddingGuests, g => g.name).sort(), guests);
assert.deepEqual(Object.keys(wishes).sort(), guests);
assert.equal(new Set(Object.values(wishes)).size, guests.length);
for (const { name, x, y } of weddingGuests) {
  assert.ok(wishes[name].trim());
  assert.ok(x > 0 && x < 400 && y > 0 && y < 225);
}
assert.equal(new Set(weddingGuests.map(g => [g.x, g.y].join(','))).size, guests.length);

// Smoke-test drawing operations, including cached backgrounds, movement,
// close-ups and each guest highlight. This checks commands, not screenshots.
function makeCanvas(width = 400, height = 225) {
  const gradient = { addColorStop() {} };
  const ctx = {
    depth: 0, pixels: 0, images: 0, origins: new Set(),
    save() { this.depth++; },
    restore() { assert.ok(--this.depth >= 0); },
    translate(x, y) { this.origins.add(x + ',' + y); },
    scale() {}, rect() {}, clip() {}, beginPath() {}, clearRect() {},
    createLinearGradient() { return gradient; },
    createRadialGradient() { return gradient; },
    fillRect(x, y, w, h) {
      assert.ok(Number.isFinite(x + y + w + h), 'Invalid drawing coordinates');
      assert.ok(this.fillStyle, 'Missing paint');
      this.pixels++;
    },
    drawImage(image) {
      assert.equal(image.width, 400);
      assert.equal(image.height, 225);
      assert.ok(image.getContext('2d').pixels > 0, 'Empty background');
      this.images++;
    },
  };
  ctx.canvas = { width, height, getContext(type) { assert.equal(type, '2d'); return ctx; } };
  return ctx.canvas;
}

function checkFrame(draw) {
  const ctx = makeCanvas().getContext('2d');
  draw(ctx);
  assert.equal(ctx.depth, 0);
  assert.ok(ctx.images > 0 && ctx.pixels > 0);
  return ctx;
}

// Screen coordinates must stay aligned with the wedding roster and movement area.
const screens = [[1920,945,177],[1366,768,149],[2560,1080,210],[1120,700,176],
  [768,1024,210],[390,844,260],[360,640,270],[844,390,106],[320,568,263]];
const source = makeCanvas();
source.getContext('2d').fillStyle = '#000';
source.getContext('2d').fillRect(0,0,400,225);
for (const [width,height,bar] of screens) {
  for (const place of places) {
    const wedding = place === 'party' || place === 'wedding';
    const {w,h,x,y} = window.gameViewport.frame(width,height,height-bar,wedding);
    assert.ok(Math.abs(h-height*w/width) <= .51);
    if (wedding) assert.ok(y >= 0 && y+193 <= (height-bar)*w/width+1, 'Keep the arch and guest rows in view');
    assert.ok(x+(wedding ? 0 : 104) >= 0 && x+(wedding ? 400 : 296) <= w);
    assert.ok(y+(wedding ? 61 : 82) > 0 && y+(wedding ? 190 : 205) <= (height-bar)*w/width+1);
    const extra = makeCanvas(w,h).getContext('2d');
    window.extendScene(extra,source,place,x,y,1);
    assert.equal(extra.depth,0);
  }
}
const prints = new Set();
for (let part = -1; part < scenes.length; part++) {
  const canvas = makeCanvas(32,32);
  const ctx = canvas.getContext('2d');
  const marks = [];
  ctx.fillRect = (x,y,w,h) => {
    assert.ok(x >= 0 && y >= 0 && x+w <= 32 && y+h <= 32);
    marks.push([ctx.fillStyle,x,y,w,h]);
  };
  window.filmAlbum.draw(canvas,part,[]);
  prints.add(JSON.stringify(marks));
}
assert.equal(prints.size, 11);

// The wishes menu still shows the wedding guests and the two brides.
const weddingFace = makeCanvas(32, 32);
const faceContext = weddingFace.getContext('2d');
const portraits = new Set();
for (const name of [...guests, 'Elysia', 'Eden']) {
  const marks = [];
  const fill = faceContext.fillRect;
  faceContext.fillRect = function (...args) {
    marks.push([this.fillStyle, ...args]);
    fill.apply(this, args);
  };
  window.drawWeddingPortrait(weddingFace, name, 0);
  faceContext.fillRect = fill;
  assert.equal(weddingFace.width, weddingFace.height);
  assert.equal(faceContext.depth, 0);
  assert.ok(marks.length > 150, 'Missing portrait: ' + name);
  portraits.add(JSON.stringify(marks));
}
assert.equal(portraits.size, 13, 'Each wishes menu portrait should be distinct');

// Render gallery sprites with the same drawing functions used on the stage.
for (const name of [...guests,'Elysia','Eden']) {
  const sprite = makeCanvas(48,72).getContext('2d');
  const id = name.toLowerCase();
  if (guests.includes(name)) window.drawGuest(sprite,name);
  else pixelScene.drawCast(sprite,id);
  assert.ok(sprite.pixels > 0 && sprite.depth === 0, name);
  const art = readFileSync(new URL('art/portraits/' + id + '.png',web));
  assert.equal(art.toString('ascii',1,4),'PNG');
  assert.equal(art.readUInt32BE(16),name === 'Kevin' ? 316 : name === 'Su' ? 152 : 1000);
}
// Text-only dialogue still needs its speaker, lines, choices and ending controls.
const html = readFileSync(new URL('index.html',web),'utf8');
const dialogue = html.match(/<section id="dialogue"[^>]*>([\s\S]*?)<\/section>/)?.[1];
assert.ok(dialogue);
assert.doesNotMatch(dialogue, /<(?:canvas|img|picture|svg)\b|class="portrait"|id="leave-moment"/);
for (const id of ['speaker', 'words', 'choices', 'end']) assert.ok(dialogue.includes('id="' + id + '"'));

for (const place of places.slice(0, -2)) {
  checkFrame(ctx => pixelScene.paint(ctx, 0, place));
  checkFrame(ctx => pixelScene.paint(ctx, 850, place, { x: -42, y: 20 }));
  checkFrame(ctx => pixelScene.paint(ctx, 2250, place, { close: true, heart: true }));
}

// Check the cached background separately from the props that vary by save.
function decor(chapter, bowlChoice, photographed = false) {
  const marks = [];
  let layer;
  checkFrame(g => {
    const { drawImage, fillRect } = g;
    g.drawImage = image => { layer = image; drawImage.call(g, image); };
    g.fillRect = (...rect) => {
      if (rect[1] < 105) marks.push([g.fillStyle, ...rect]);
      fillRect.apply(g, rect);
    };
    pixelScene.paint(g, 0, scenes[chapter-1].place, { chapter, bowlChoice, photographed });
  });
  return { layer, marks };
}
const market = decor(1), pottery = decor(6);
assert.notEqual(market.layer, pottery.layer);
assert.equal(market.layer, decor(1).layer);
assert.notDeepEqual(pottery.marks, decor(6, 0).marks);
assert.notDeepEqual(decor(6, 0).marks, decor(6, 1).marks);
assert.notDeepEqual(decor(7, 0).marks, decor(7, 1).marks);
assert.notDeepEqual(decor(7, 0).marks, decor(7, 0, true).marks);
assert.deepEqual(decor(3).marks, decor(3, 1, true).marks);

// Live scenes change only on input; animated wedding frames belong to file export.
const game = readFileSync(new URL('game.js',web),'utf8');
assert.doesNotMatch(game,/\$\(['"](?:portrait|leave-moment)['"]\)|dataset\.moment/);
assert.doesNotMatch(game,/requestAnimationFrame|weddingMotion|wedding-face/);
assert.doesNotMatch(readFileSync(new URL('style.css',web),'utf8'),/@keyframes|animation\s*:/);
for (const place of places.slice(0,6)) {
  const p = pixelScene.createMotion();
  for (const key of 'dw') assert.ok(pixelScene.step(p,place,key));
  assert.deepEqual([p.x,p.y],[6,-4]);
  for (const key of 'as') pixelScene.step(p,place,key);
  assert.deepEqual([p.x,p.y],[0,0]);
  for (let i=0;i<20;i++) pixelScene.step(p,place,'s');
  assert.equal(p.y, ['studio','stream'].includes(place) ? 11 : 20);
}
// Retain coverage of the standalone motion integrator.
const { createMotion, move } = pixelScene;
const straight = createMotion(), diagonal = createMotion();
for (const dt of [16, 17, 33, 8, 2000]) {
  const before = straight.x;
  move(straight, 'lake', false, 1, 0, dt);
  move(diagonal, 'lake', false, 1, -1, dt);
  assert.ok(straight.x > before && straight.x - before <= 75 * .065 + 1e-9);
  assert.ok(Math.abs(Math.hypot(diagonal.x, diagonal.y) - straight.x) < 1e-9);
}
assert.equal(straight.eden.distance, 0);
for (const place of ['lake', 'studio', 'stream']) {
  const m = createMotion();
  const floor = place === 'lake' ? 20 : 11;
  for (let i = 0; i < 32; i++) move(m, place, false, 0, 1, 20);
  assert.equal(m.y, floor);
  assert.equal(m.elysia.distance, floor);
  assert.equal(m.elysia.amount, 0);
  move(m, place, false, 0, -1, 16);
  assert.ok(m.y < floor && m.elysia.dy < 0, 'Reverse immediately at the floor');
}

// Record the actual sprite commands for boots, shadows and the hand clasp.
function poseAt(place, time, motion, inspectFrame) {
  const marks = { '#eac78b': [], '#f1cb92': [], '#513a4c80': [], '#ffdcc7': [], '#975369': [] };
  const frame = checkFrame(ctx => {
    const fill = ctx.fillRect;
    ctx.fillRect = function (...rect) {
      marks[this.fillStyle]?.push(rect);
      fill.call(this, ...rect);
    };
    pixelScene.paint(ctx, time, place, motion);
  });
  inspectFrame?.(frame);
  return marks;
}

// A reload should put both actors and the hand clasp back at the last
// coordinates without resuming a half-finished step.
{
  const walk = createMotion();
  for (let i = 0; i < 15; i++) move(walk, 'lake', true, 1, -1, 16);
  const { x, y } = walk;
  assert.ok(x > 0 && y < 0);
  const resumed = createMotion('lake', JSON.parse(JSON.stringify({ x, y })));
  assert.deepEqual(resumed, Object.assign(createMotion(), { x, y }));
  const marks = poseAt('lake', 0, { ...resumed, close: true, heart: true });
  assert.deepEqual(marks, poseAt('lake', 0, { x, y, close: true, heart: true }));
  assert.ok(marks['#ffdcc7'].length);
  for (const bad of [null, { x }, { x: '1', y }, { x: 43, y }, { x, y: 12 }, { x, y: -21 }]) {
    assert.deepEqual(createMotion('studio', bad), createMotion());
  }
}

// The boot in contact with the floor must stay on the same canvas pixel.
// Compare the actual gold boot insets, including Eden's mirrored X axis.
for (const fps of [30, 60, 144]) {
  for (const dx of [0, 1]) {
    const walk = createMotion();
    const dt = 1000 / fps;
    const contacts = new Map();
    for (const dy of [-1, 1, -1]) {
      const switches = { elysia: 0, eden: 0 };
      while (walk.y !== dy * 20) {
        assert.ok(move(walk, 'market', true, dx, dy, dt));
        const y = Math.round(181 + walk.y);
        const x = Math.round(181 + walk.x);
        const marks = poseAt('market', 0, { ...walk, close: true }, frame => {
          assert.ok(frame.origins.has(x + ',' + y));
          assert.ok(frame.origins.has((x + 38) + ',' + y));
        });
        assert.deepEqual(marks['#ffdcc7'], [[x + 16, y - 9, 6, 4]], 'Hand clasp follows both actors');
        for (const [id, color, origin, mirror] of [
          ['elysia', '#eac78b', x, 1], ['eden', '#f1cb92', x + 38, -1],
        ]) {
          const { support } = walk[id];
          const [bx, by] = marks[color][support === 1 ? 0 : 1];
          const contact = [origin + mirror * bx, y + by];
          const last = contacts.get(id);
          if (last?.support === support) {
            assert.deepEqual(contact, last.contact, id + ' slid at ' + fps + ' fps');
          } else if (last) switches[id]++;
          contacts.set(id, { support, contact });
        }
      }
      assert.ok(switches.elysia && switches.eden, 'Both actors alternate the supporting boot');
    }
  }
}
// Simulate the game loop sleeping as soon as a brief key tap has settled.
const tap = createMotion();
move(tap, 'market', true, 0, 1, 16);
for (let i = 0; i < 10 && (tap.elysia.amount || tap.eden.amount); i++) {
  move(tap, 'market', true, 0, 0, 16);
}
const resting = { x: tap.x, y: tap.y, close: true };
assert.equal(tap.elysia.amount + tap.eden.amount, 0);
assert.deepEqual(poseAt('market', 0, { ...tap, close: true }), poseAt('market', 0, resting));

const pair = createMotion();
const steps = new Set(), responses = new Set();
for (let i = 0; i < 60; i++) {
  move(pair, 'studio', false, 1, 0, 16);
  const marks = poseAt('studio', i * 16, pair);
  steps.add(JSON.stringify(marks['#eac78b']));
  responses.add(JSON.stringify(marks['#f1cb92']));
  for (const [, y] of marks['#513a4c80']) assert.ok(y === 165 || y === 167);
  assert.deepEqual(marks['#975369'], [[0,-28,4,2],[0,-28,4,2]]);
}
assert.ok(steps.size > 5 && responses.size > 5, 'Both characters take steps');
assert.equal(pair.x, 42);
assert.equal(pair.elysia.distance, 42);
assert.equal(pair.eden.distance, 32);
assert.equal(pair.elysia.amount + pair.eden.amount, 0);
assert.equal(move(pair, 'studio', false, 1, 0, 50), false);
assert.deepEqual(poseAt('studio', 200, pair), poseAt('studio', 2900, pair));
for (let i = 0; i < 30; i++) move(pair, 'studio', false, -1, 0, 20);
assert.ok(pair.elysia.dx < 0 && pair.eden.dx < 0);
assert.ok(Math.abs(pair.eden.distance - 64) < 1e-9, 'Eden walks back to her mark');
const stopped = pair.x;
for (let i = 0; i < 8; i++) move(pair, 'studio', false, 0, 0, 16);
assert.equal(pair.x, stopped);
assert.equal(pair.elysia.amount, 0);
assert.equal(poseAt('stream', 300, pair)['#f1cb92'].length, 0);
const close = createMotion();
for (const time of [0, 250, 760, 1800, 2900]) {
  move(close, 'studio', true, 1, 0, 40);
  const marks = poseAt('studio', time, { ...close, close: true });
  assert.deepEqual(marks['#ffdcc7'], [[197 + Math.round(close.x),158,6,4]]);
  const kiss = checkFrame(ctx => paintWedding(ctx, time, { kiss: true }));
  assert.equal([...kiss.origins].filter(origin => origin.startsWith('3,')).length, 1,
    'Both faces tilt to the same height');
}
for (const flowers of [0, 1]) {
  for (const party of [false, true]) {
    for (const kiss of [false, true]) {
      for (const guest of [null, ...guests]) {
        const frame = checkFrame(ctx => paintWedding(ctx, 3300, { flowers, party, kiss, guest }));
        for (const { x, y } of weddingGuests) assert.ok(frame.origins.has(x + ',' + y));
      }
    }
  }
}
for (const flowers of [0, 1]) {
  checkFrame(ctx => paintWedding(ctx, 0, { party: true, flowers, still: true }));
}
// A print or reduced-motion scene must be independent of the animation clock.
function weddingPixels(time, options) {
  const marks = [];
  checkFrame(ctx => {
    const paint=ctx.fillRect;
    ctx.fillRect=function(...args) {
      marks.push([ctx.fillStyle,...args]);
      paint.apply(ctx,args);
    };
    paintWedding(ctx,time,options);
  });
  return JSON.stringify(marks);
}
for (const pose of [{ring:true},{kiss:true},{party:true},{}]) {
  assert.notEqual(weddingPixels(380,pose),weddingPixels(1910,pose));
  const still={...pose,still:true};
  assert.equal(weddingPixels(380,still),weddingPixels(1910,still));
}
assert.notEqual(weddingPixels(790,{ring:true}),weddingPixels(790,{}));
// Browsers without Web Audio must still be able to play the entire story.
assert.equal(dateMusic.toggle(), false);
for (const mode of ['date', 'longing', 'wedding']) dateMusic.scene(mode);
for (const sound of ['choice', 'ring', 'photo']) dateMusic.chime(sound);
assert.equal(dateMusic.enabled, false);

console.log('OK · ' + scenes.length + ' chương · ' + lines.length + ' lượt thoại và lời kể · ' +
  endings.size + ' tổ hợp · ' + lines.length * endings.size + ' lần khôi phục mã · ' +
  guests.length + ' khách mời · 96 trạng thái cảnh cưới · ' + screens.length*places.length + ' bố cục');
