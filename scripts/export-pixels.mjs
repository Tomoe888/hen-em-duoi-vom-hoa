// node scripts/export-pixels.mjs [output-directory] (Node 22.2+)
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { crc32, deflateSync } from 'node:zlib';

// Only the axis-aligned pixel drawing operations used by the cast and patterns.
// Keep the context object alive across resizes, as in a browser canvas.
function makeCanvas(width = 300, height = 150) {
  let pixels, state;
  const stack = [];
  const colors = new Map();
  function reset() {
    pixels = Buffer.alloc(width * height * 4);
    state = { x: 0, y: 0, sx: 1, sy: 1, fillStyle: '#000000' };
    stack.length = 0;
  }
  function color(hex) {
    if (!colors.has(hex)) {
      if (!/^#[\da-f]{6}([\da-f]{2})?$/i.test(hex)) throw new Error('Invalid pixel color: ' + hex);
      colors.set(hex, Buffer.from(hex.slice(1).padEnd(8, 'f'), 'hex'));
    }
    return colors.get(hex);
  }
  function rect(x, y, w, h, source) {
    const x1 = Math.round(state.x + x * state.sx);
    const x2 = Math.round(state.x + (x + w) * state.sx);
    const y1 = Math.round(state.y + y * state.sy);
    const y2 = Math.round(state.y + (y + h) * state.sy);
    const left = Math.min(x1, x2), right = Math.max(x1, x2);
    const top = Math.min(y1, y2), bottom = Math.max(y1, y2);
    // Reject clipping even on the small source canvas, before the chart is cropped.
    if (!(left >= 0 && top >= 0 && right <= width && bottom <= height)) {
      throw new Error(`Rectangle (${left},${top})–(${right},${bottom}) outside ${width}×${height}`);
    }
    if (right <= left || source?.[3] === 0) return;
    for (let row = top; row < bottom; row++) {
      const start = (row * width + left) * 4;
      const end = (row * width + right) * 4;
      if (!source || source[3] === 255) {
        pixels.fill(source ?? 0, start, end);
        continue;
      }
      // Source-over for translucent shadows and highlights, in straight RGBA.
      for (let i = start; i < end; i += 4) {
        const retained = pixels[i + 3] * (1 - source[3] / 255);
        const alpha = source[3] + retained;
        for (let k = 0; k < 3; k++) {
          pixels[i + k] = Math.round((source[k] * source[3] + pixels[i + k] * retained) / alpha);
        }
        pixels[i + 3] = Math.round(alpha);
      }
    }
  }
  reset();
  const canvas = {
    get width() { return width; },
    set width(n) { width = n; reset(); },
    get height() { return height; },
    set height(n) { height = n; reset(); },
    getContext(type) { return type === '2d' ? ctx : null; },
    rgbaAt(x, y) { return pixels.readUInt32BE((y * width + x) * 4); },
    toPNG() { return png(width, height, pixels); },
  };
  const ctx = {
    canvas,
    get fillStyle() { return state.fillStyle; },
    set fillStyle(hex) { state.fillStyle = hex; },
    save() { stack.push({ ...state }); },
    restore() { state = stack.pop() ?? state; },
    translate(x, y) { state.x += state.sx * x; state.y += state.sy * y; },
    scale(x, y) { state.sx *= x; state.sy *= y; },
    fillRect(x, y, w, h) { rect(x, y, w, h, color(state.fillStyle)); },
    clearRect(x, y, w, h) { rect(x, y, w, h); },
    getImageData(x, y, w, h) {
      const data = new Uint8ClampedArray(w * h * 4);
      const left = Math.max(0, x), right = Math.min(width, x + w);
      if (left < right) {
        for (let row = Math.max(y, 0); row < Math.min(height, y + h); row++) {
          const start = (row * width + left) * 4;
          data.set(pixels.subarray(start, start + (right - left) * 4), ((row - y) * w + left - x) * 4);
        }
      }
      return { data, width: w, height: h };
    },
  };
  return canvas;
}

function chunk(tag, data) {
  const bytes = Buffer.alloc(data.length + 12);
  bytes.writeUInt32BE(data.length);
  bytes.write(tag, 4, 'ascii');
  data.copy(bytes, 8);
  bytes.writeUInt32BE(crc32(bytes.subarray(4, -4)), bytes.length - 4);
  return bytes;
}

function png(width, height, pixels) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6; // RGBA
  const stride = width * 4;
  const rows = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    // The leading byte of each row stays zero (no filtering).
    pixels.copy(rows, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header),
    chunk('IDAT', deflateSync(rows)), chunk('IEND', Buffer.alloc(0)),
  ]);
}

const web = new URL('../web/', import.meta.url);
const window = {};
const portrait = makeCanvas(32, 32);
const document = {
  createElement: tag => tag === 'canvas' ? makeCanvas() : null,
  querySelector: selector => selector === '#portrait' ? portrait : null,
};
const sandbox = vm.createContext({ document, window });
for (const filename of ['scene.js', 'guests-top.js', 'guests-bottom.js', 'wedding.js', 'pattern.js']) {
  vm.runInContext(readFileSync(new URL(filename, web), 'utf8'), sandbox, { filename });
}

function checkChart({ cols, rows, palette, total, tiles }, chart, sprite) {
  assert([cols, rows].every(n => Number.isInteger(n) && n > 0 && n % 5 === 0));
  assert.equal(tiles.length, cols * rows);
  assert(palette.length > 0 && palette.length <= 18);
  const swatches = palette.map(({ color, label }) => {
    assert.match(color, /^#[\da-f]{6}$/i);
    assert.match(label, /^#[\da-f]{6}$/i);
    return parseInt(color.slice(1) + 'ff', 16);
  });
  assert.equal(new Set(swatches).size, palette.length, 'Duplicate palette entry');
  assert.equal(chart.width, cols * 28 + 108);
  assert.equal(chart.height, rows * 28 + 236 + Math.ceil(palette.length / 3) * 48);
  assert.equal(sprite.width, cols * 20);
  assert.equal(sprite.height, rows * 20);

  const counts = Array(palette.length).fill(0);
  tiles.forEach((code, i) => {
    const x = i % cols, y = Math.floor(i / cols);
    assert(Number.isInteger(code) && code >= 0 && code <= palette.length, `Invalid tile ${i}`);
    if (code) {
      assert(Math.min(x, y, cols - 1 - x, rows - 1 - y) >= 2, `Missing margin at ${x},${y}`);
      counts[code - 1]++;
    }
    // Sample away from the grid lines and numerals, including unpainted cells.
    assert.equal(chart.rgbaAt(54 + 28 * x + 4, 138 + 28 * y + 4), swatches[code - 1] ?? 0xfffdfaff);
    assert.equal(sprite.rgbaAt(20 * x + 10, 20 * y + 10), swatches[code - 1] ?? 0);
  });
  counts.forEach((n, i) => {
    assert(n > 0, `Unused palette entry ${i + 1}`);
    assert.equal(n, palette[i].count, `Incorrect count for ${palette[i].color}`);
  });
  assert.equal(counts.reduce((sum, n) => sum + n, 0), total);
}

const names = ['Kevin', 'Elysia', 'Aponia', 'Eden', 'Vill-V', 'Kalpas', 'Su', 'Sakura',
  'Kosma', 'Mobius', 'Griseo', 'Hua', 'Pardofelis'];
const output = process.argv[2] ?? fileURLToPath(new URL('../dist/pixel-templates/', import.meta.url));
// Validate the entire batch before replacing any previously exported files.
const files = names.map(name => {
  try {
    const chart = makeCanvas(), sprite = makeCanvas();
    const data = window.pixelPatterns.paint(chart.getContext('2d'), name, true);
    const plain = window.pixelPatterns.paint(sprite.getContext('2d'), name, false);
    assert.deepEqual(data, plain, 'Grid and sprite have different tile maps or palettes');
    checkChart(data, chart, sprite);
    console.log(`${name} · ${data.cols}×${data.rows} · ${data.total} cells · ${data.palette.length} colors`);
    return { name, luoi: chart.toPNG(), pixel: sprite.toPNG() };
  } catch (cause) {
    throw new Error(`Cannot export ${name}: ${cause.message}`, { cause });
  }
});
for (const folder of ['luoi', 'pixel']) {
  const directory = join(output, folder);
  mkdirSync(directory, { recursive: true });
  for (const file of files) writeFileSync(join(directory, file.name + '.png'), file[folder]);
  console.log(`${names.length} PNG → ${directory}`);
}
