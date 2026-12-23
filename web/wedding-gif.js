// GIF89a for the wedding postcard. One shared palette prevents flicker between frames.
// Index 0 means "keep the previous pixel"; the first frame is entirely opaque.
const rgb = (data, i) => (data[i] << 16) | (data[i+1] << 8) | data[i+2];

function palette(data) {
  const counts = new Map();
  for (let i = 0; i < data.length; i += 4) {
    const c = rgb(data,i);
    counts.set(c, (counts.get(c) || 0) + 1);
  }
  const table = new Uint8Array(768);
  const cache = new Map();
  const colors = Array.from(counts, ([c,n]) => ({
    c, r:c >> 16, g:(c >> 8) & 255, b:c & 255, weight:Math.sqrt(n), distance:Infinity
  }));
  // Prefer common colors, then spend entries on small, distinct details like eyes and gems.
  let next = colors.reduce((a,b) => a.weight > b.weight ? a : b);
  for (let k = 1; k <= 255 && next; k++) {
    const {r,g,b} = next;
    table.set([r,g,b], k*3);
    let best = 0;
    next = null;
    for (const color of colors) {
      const d = 2*(r-color.r)**2 + 3*(g-color.g)**2 + (b-color.b)**2;
      if (d < color.distance) {
        color.distance = d;
        cache.set(color.c,k);
      }
      const score = color.weight * color.distance;
      if (score > best) { best = score; next = color; }
    }
  }
  function index(c) {
    const known = cache.get(c);
    if (known !== undefined) return known;
    const r = c >> 16, g = (c >> 8) & 255, b = c & 255;
    let best = Infinity, result = 1;
    for (let i = 3; i < table.length; i += 3) {
      const d = 2*(r-table[i])**2 + 3*(g-table[i+1])**2 + (b-table[i+2])**2;
      if (d < best) { best = d; result = i/3; }
    }
    cache.set(c,result);
    return result;
  }
  return {table,index};
}

// GIF LZW, 8-bit pixels. The decoder adds each phrase one code later than the encoder.
function compressor() {
  const dictionary = new Uint16Array(4096 * 256);
  const used = new Uint32Array(4096);
  return pixels => {
    const output = [8,0];
    let block = 1, bits = 0, buffer = 0, width = 9, next = 258;
    function byte(value) {
      if (output[block] === 255) { block = output.length; output.push(0); }
      output.push(value & 255);
      output[block]++;
    }
    function emit(code) {
      buffer |= code << bits;
      bits += width;
      while (bits >= 8) { byte(buffer); buffer >>>= 8; bits -= 8; }
      if (next === 1 << width && width < 12) width++;
    }
    function clear() {
      for (let j = 258; j < next; j++) dictionary[used[j]] = 0;
      next = 258;
      width = 9;
    }
    emit(256);
    let prefix = pixels[0];
    for (let i = 1; i < pixels.length; i++) {
      const value = pixels[i], key = prefix * 256 + value;
      if (dictionary[key]) { prefix = dictionary[key]; continue; }
      emit(prefix);
      if (next < 4096) {
        used[next] = key;
        dictionary[key] = next++;
      } else {
        emit(256);
        clear();
      }
      prefix = value;
    }
    emit(prefix);
    emit(257);
    if (bits) byte(buffer);
    output.push(0);
    clear();
    return Uint8Array.from(output);
  };
}

export async function encodeWedding({picture, scene, paint}, progress) {
  const {width,height} = picture;
  const {width:w,height:h} = scene.canvas;
  const first = picture.getContext('2d').getImageData(0,0,width,height).data;
  const {table,index} = palette(first);
  const word = n => [n & 255, n >> 8];
  const parts = ['GIF89a', new Uint8Array([...word(width),...word(height),247,0,0]), table,
    new Uint8Array([33,255,11]),'NETSCAPE2.0',new Uint8Array([3,1,0,0,0])];
  const compress = compressor();
  const delay = 8; // centiseconds
  const frames = 10800 / (delay * 10);
  function append(pixels,x,y,w,h) {
    parts.push(new Uint8Array([
      33,249,4,5,delay,0,0,0, // retain previous image, transparent index 0
      44,...word(x),...word(y),...word(w),...word(h),0
    ]),compress(pixels));
  }
  const full = new Uint8Array(width*height);
  for (let i = 0; i < full.length; i++) full[i] = index(rgb(first,i*4));
  append(full,0,0,width,height);

  // The border and caption never change. Read only the native 400 × 225 scene
  // and expand changed pixels to the postcard's 3 × 3 squares without smoothing.
  const previous = new Uint8Array(w*h);
  const delta = new Uint8Array(w*h*9);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    previous[y*w+x] = full[(40+3*y)*width+40+3*x];
  }
  let start = performance.now();
  for (let frame = 1; frame < frames; frame++) {
    if (frame === 1 || performance.now()-start > 12) {
      progress(Math.ceil(frame*100/frames));
      await new Promise(resolve => setTimeout(resolve,0));
      start = performance.now();
    }
    paint(frame*delay*10);
    const data = scene.getImageData(0,0,w,h).data;
    delta.fill(0);
    for (let y = 0; y < h; y++) {
      let changed = false;
      const row = y*w*9;
      for (let x = 0; x < w; x++) {
        const i = y*w+x;
        const color = index(rgb(data,i*4));
        if (color === previous[i]) continue;
        previous[i] = color;
        const pos = row+x*3;
        delta[pos] = delta[pos+1] = delta[pos+2] = color;
        changed = true;
      }
      if (changed) {
        delta.copyWithin(row+w*3,row,row+w*3);
        delta.copyWithin(row+w*6,row,row+w*3);
      }
    }
    append(delta,40,40,w*3,h*3);
  }
  parts.push(new Uint8Array([59]));
  return new Blob(parts,{type:'image/gif'});
}
