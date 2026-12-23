// Draw the scenery outside the stage in the stage's own pixel coordinates.
// The caller caches this layer and paints the moving 400 × 225 frame on top.
window.extendScene = function extendScene(g, source, place, x, y, flowers = 0) {
  const { width, height } = g.canvas;
  const left = -x, right = width - x, top = -y, bottom = height - y;
  const sides = left < 0 || right > source.width;
  const party = place === 'party', wedding = party || place === 'wedding';
  const lake = place === 'lake' || place === 'proposal';
  const porch = place === 'porch', market = place === 'market';
  const garden = !lake && !wedding && !porch && !market;
  const night = place === 'proposal' || party || garden;
  const round = Math.round;
  let seed = 9023;
  function rand(n) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(n * seed / 4294967296);
  }
  function rect(color, u, v, w = 1, h = 1) {
    g.fillStyle = color;
    g.fillRect(round(u), round(v), w, h);
  }
  function oval(color, u, v, a, b) {
    for (let j = -b; j <= b; j++) {
      const dx = round(a * Math.sqrt(1 - (j / (b + .25)) ** 2));
      rect(color, u - dx, v + j, 2 * dx + 1);
    }
  }
  function band(start, end, ...colors) {
    const ramp = g.createLinearGradient(0, start, 0, end);
    colors.forEach((c, i) => ramp.addColorStop(i / (colors.length - 1), c));
    rect(ramp, left, start, width, end - start);
  }
  function petals(start, end, count) {
    for (let i = 0; i < count; i++) {
      const u = left + rand(width), v = start + rand(end - start);
      rect(night ? '#f69ec1' : '#ffadc0', u, v, 2 + rand(2));
      if (rand(3)) rect('#ffe2d6', u + 1, v - 1, 2);
    }
  }

  function sky() {
    const [high, low, mist] = {
      lake: ['#392e6e', '#785494', '#ffd7a5'],
      proposal: ['#0e0e2a', '#161737', '#ed9eaa'],
      wedding: ['#6095c7', '#90c6e0', '#ffdfb7'],
      party: ['#101331', '#252254', '#f79294'],
      market: ['#635284', '#ae86ae', '#ffb797'],
      porch: ['#4e394c', '#5e4650', '#b1acbe'],
    }[place] || ['#11122b', '#23213c', '#5e456d'];
    if (top < 0) band(Math.min(-140, top), 0, high, low);
    // The upper 23 pixels of the setting sun's halo are above the stage.
    if (place === 'lake' && top < 0) {
      const sunset = g.createRadialGradient(194, 74, 0, 194, 74, 97);
      sunset.addColorStop(0, '#ffe693ed');
      sunset.addColorStop(1, '#ffe69300');
      rect(sunset, 97, -23, 194, 23);
    }
    const horizon = wedding ? 82 : lake ? 96 : garden ? 76 : market ? 63 : 73;
    band(0, horizon, porch ? '#536380' : low, mist);
    rect(mist, left, horizon, width, 120 - horizon);
    for (let i = 0; !porch && i < width * (60 - top) / 600; i++) {
      const u = left + rand(width), v = top + rand(60 - top);
      if (night && rand(5)) {
        rect(i % 3 ? '#dfd7ff91' : '#fff1c3', u, v);
        if (i % 13 === 0) {
          rect('#ffecbbba', u - 1, v, 3);
          rect('#fff9dc', u, v - 2, 1, 5);
        }
      } else if (!lake) {
        rect(night ? '#f9abb54a' : '#fff1db74', u, v, 6 + rand(34));
        if (!night && !rand(4)) oval('#fff0de52', u + 12, v - 2, 10, 2);
      }
    }
  }

  function canopy() {
    const colors = wedding
      ? party ? ['#784069','#a55577','#db858e'] : ['#c57797','#ee9fb4','#ffd4c5']
      : night ? ['#2a1d46','#4e2a5b','#793b75','#a9508d','#e08cb3','#ffb6cc'] : ['#733353','#a04068','#cf5780','#ee7c99','#ffabba','#ffdee0'];
    for (const side of [-1, 1]) {
      const reach = wedding ? 116 : side < 0 ? 166 : 148;
      const start = Math.min(side < 0 ? left : 400 - right, 0);
      const clusters = [];
      for (let d = start; d < reach; d += 6) {
        const u = side < 0 ? d : 399 - d;
        const crown = (wedding ? -64 : -40) * (1 - d / reach) + Math.sin(u * .08) * 10;
        const base = d < 0 ? (lake ? 114 : 39) + Math.sin(d / 18) * 10 : 5;
        for (let v = base; v > Math.max(top - 8, crown); v -= 9) {
          clusters.push([u + rand(12) - 6, v - rand(9), rand(100)]);
        }
      }
      for (const [cx, cy] of clusters.sort((a, b) => a[2] - b[2])) {
        const r = 5 + rand(9), k = wedding ? 0 : cy < 4 ? 1 + rand(3) : rand(3);
        oval(colors[k], cx, cy + 3, r + 2, 7);
        oval(colors[k + 1], cx, cy, r, 6);
        if (wedding) oval(colors[2], cx + 1, cy - 3, r - 3, 3);
        for (let i = 0; i < 14; i++) rect(colors[k + rand(3)], cx + rand(r * 2) - r, cy + 1 - rand(9), 1 + rand(3), 1 + rand(2));
      }
    }
    if (top < 0) {
      // Join the irregular silhouettes of the two existing cherry crowns.
      for (let u = 0; u < 400; u += 4) {
        if (Math.abs(200 - u) < (wedding ? 79 : 32)) continue;
        const h = 2 + rand(5);
        for (let i = 0; i < h; i++) g.drawImage(source, u, i, 4, 1, u, -i - 1, 4, 1);
      }
      petals(top, 0, width * -top / 1350);
    }
  }

  function shoreline() {
    const ridges = night ? ['#9c617e','#694c73','#423962'] : ['#cca3b7','#9c96ac','#738e94'];
    for (let i = 0; i < 3; i++) {
      for (let u = left - (left & 1); u < right; u += 2) {
        const v = round(57 + i * 9 + Math.sin(u / 31 + i) * 6 + Math.sin(u / 11 - i) * 2);
        rect(ridges[i], u, v, 2, 84 - v);
      }
    }
    band(82, 125, night ? '#cb7d97' : '#cbdbcb', night ? '#594e85' : '#77a6ad');
    for (let i = 0; i < width / 3; i++) rect('#fff2d64d', left + rand(width), 82 + rand(35), 3 + rand(13));
    for (let i = 0; i < width / 5; i++) {
      const u = left + rand(width), v = 91 + rand(10);
      oval(night ? '#2a2a48' : '#415564', u, v + 2, 17, 13);
      oval(night ? '#454065' : '#627873', u, v, 17, 11);
      oval(night ? '#625879' : '#92a576', u, v - 6, 13, 4);
    }
  }

  function jetty() {
    const boards = night ? ['#554467','#654f6f','#564063','#47375a'] : ['#b77879','#cd8982','#ae7175','#9e6874'];
    const edge = night ? '#272141' : '#573147';
    rect(edge, left, 119, width, bottom - 119);
    // Row seven starts eleven pixels before the original frame ends.
    for (let v = 214, n = 7; v < bottom; n++) {
      const h = Math.min(6 + n, 19);
      rect(boards[n % 4], left, v, width, h - 1);
      rect(night ? '#997392' : '#f9b490', left, v, width);
      for (let i = 0; i < width / 12; i++) rect(i % 3 ? '#38193425' : '#fcd79f42', left + rand(width), v + 1 + rand(h - 3), 2 + rand(18));
      const seam = n % 2 ? 265 + 3 * n : 144 - 4 * n;
      for (let j = 0; j < h; j++) rect(edge, seam + (n % 2 ? 3 : -3) * j / (h - 1), v + j);
      for (const offset of [-4, 4]) rect(edge, seam + offset, v + 2, 2);
      v += h;
    }
    petals(225, bottom, width * (bottom - 225) / 370);
  }

  // Ease the perspective in tall windows so that the flower beds stay visible.
  const carpet = v => round(89 + 89 * (1 - Math.exp((225 - v) / 200)));
  function aisle() {
    const wood = party ? ['#412e48','#694055','#825261'] : ['#8c5860','#bc8078','#d69886'];
    for (let v = sides ? 115 : 225; v < bottom; v += 11) {
      rect(wood[1], left, v, width, 10);
      rect(wood[2], left, v, width);
      rect(wood[0], left, v + 10, width);
      for (let i = 0; i < width / 12; i++) rect(wood[2], left + rand(width), v + 1 + rand(9), 1 + rand(15));
      for (let u = left + rand(91); u < right; u += 91) rect(wood[0], u, v, 2, 10);
    }
    for (let v = 225; v < bottom; v++) {
      const w = carpet(v);
      rect('#6f3454', 199 - w, v, 2 * w + 3);
      rect('#fac786', 201 - w, v, 2 * w - 1);
      rect(party ? '#973454' : '#c75671', 203 - w, v, 2 * w - 5);
      for (const sign of [-1, 1]) {
        rect('#ffca928c', 200 + (w - 7) * sign, v);
        const d = Math.abs(v % 30 - 15);
        if (d < 5) rect('#ffd29199', 200 + (w - 15) * sign - (4 - d), v, 1 + 2 * (4 - d));
        if (d === 7) rect('#ffdcad', 200 + (w - 15) * sign, v);
      }
    }
    petals(225, bottom, width * (bottom - 225) / 540);
    // On wide screens frame the wedding party with lanterns outside the stage.
    if (sides) for (const side of [-1,1]) {
      const span=side<0 ? -left : right-400;
      if (span<26) continue;
      const u=side<0 ? -Math.min(32,round(span*.55)) : 399+Math.min(32,round(span*.55));
      for (const [v,dx] of [[69,0],[123,-6*side],[154,5*side]]) {
        const a=u+dx;
        if (v===69) rect('#b48069',a,12,1,57);
        else rect('#442b47',a-2,v,5,205-v);
        for (const r of [14,10,7]) oval('#ffb55022',a,v,r,r+2);
        rect('#683c54',a-5,v-7,11,15);
        rect('#ffc279',a-4,v-6,9,12);
        rect('#fff1ba',a-2,v-5,5,10);
        rect('#fffff0',a-1,v-3,2,5);
        for(const sign of [-1,1]) rect('#d99468',a-6,v+7*sign,13,2);
        if (v===69) rect('#ffae80',a-1,v+9,3,6);
      }
    }
  }

  function flowerBeds() {
    const greens = wedding
      ? party ? ['#2a2a48','#454065','#625879','#7f9d67'] : ['#415564','#627873','#92a576','#a6b679']
      : night ? ['#161a31','#202541','#283952','#47516b'] : ['#241f35','#332842','#3f3d4f','#53605c'];
    const blooms = night ? ['#c1659a','#ff98ac','#cec3ff','#f5ae8b'] : ['#ed6898','#ffbec2','#c3a0da','#f8a363'];
    const shrubs = [];
    for (let v = sides ? (lake ? 118 : 199) : 224; v < bottom + 12; v += 8) {
      const opening = wedding ? carpet(v) + 12 : v < 220 ? 131 : 65 + 13 * Math.sin((v - 225) / 21);
      for (const sign of [-1, 1]) {
        const limit = sign < 0 ? 200 - left : right - 200;
        for (let d = opening + rand(6); d < limit + 7; d += 7 + rand(5)) {
          const u = 200 + d * sign, h = v + rand(8);
          oval(greens[rand(wedding ? 2 : 3)], u, h, 11, 9);
          shrubs.push([u, h]);
        }
      }
    }
    for (const [u, h] of shrubs) {
      for (let i = 0; i < 2; i++) {
        const a = u + rand(10) - 5, b = h - rand(12);
        rect(greens[2], a, b, 1, 8);
        rect(greens[3], a - 3, b + 4, 3, 2);
        rect(wedding ? greens[2] : night ? '#6c8291' : '#8d935f', a + 1, b + 3, 3);
        if (rand(wedding ? 3 : 5)) continue;
        if (wedding) {
          const ivory = (flowers === 1) !== (rand(4) === 0);
          const shadow = ivory ? '#cb9085' : '#a64369';
          rect(shadow, a - 2, b, 5, 3);
          rect(ivory ? '#ffdbad' : '#f17c97', a - 3, b - 1, 7, 3);
          rect(ivory ? '#fffaf0' : '#ffd8cf', a - 2, b - 2, 5, 2);
          rect(shadow, a, b, 2);
          rect('#fff3c5', a - 1, b);
        } else {
          const color = blooms[rand(4)];
          rect(greens[0], a - 2, b, 5, 3);
          rect(color, a - 2, b - 1, 5, 2);
          rect(color, a - 1, b - 2, 3, 5);
          rect('#ffe5d4', a - 1, b - 2, 2);
          rect('#fff0ad', a, b);
        }
      }
    }
  }

  function trees() {
    for (let u = left + 7; u < right + 18; u += 29) {
      const v = 78 + rand(12), size = 16 + rand(13);
      rect('#6f4e51', u - 2, v, 5, size + 8);
      for (let j = -size; j <= size; j += 2) {
        const r = round(Math.sqrt(size * size - j * j) * .83);
        rect('#292f39', u - r - 2, v + j + 2, 2 * r + 4, 3);
        rect(j > 0 ? '#40504a' : garden ? '#45574f' : '#738362', u - r, v + j, r * 2, 3);
        if (r > 4) rect(garden ? '#6c7360' : '#a0a26c', u - r + rand(r * 2 - 3), v + j, 3);
      }
    }
  }

  function courtyard() {
    rect('#2c343e', left, 81, width, bottom - 81);
    if (sides) {
      trees();
      rect('#936b63', left, 191, width, 2);
      rect('#4d3c44', left, 197, width, 2);
      for (let u = 1 + Math.floor(left / 11) * 11; u < right; u += 11) {
        rect('#b78572', u, 188, 3, 15);
        rect('#deb094', u, 188, 1, 11);
      }
    }
    for (let i = 0; i < width * (bottom - 95) / 115; i++) {
      const u = left + rand(width), v = 95 + rand(bottom - 95);
      rect('#536057', u, v, 1 + rand(4));
      if (v < 203 || rand(4)) continue;
      rect('#819474', u + 1, v - 3, 1, 4);
      rect(i % 2 ? '#c585a4' : '#e6bc90', u, v - 4, 3, 2);
      rect('#ffe1a6', u + 1, v - 4);
    }
    for (let v = 225, row = 4; v < bottom; v += 6, row++) {
      rect('#3d3940', 155, v, 77, 6);
      for (let i = 0; i < 5; i++) rect(['#78646a','#997575','#8b6c6d'][(i + 2 * row) % 3], 157 + i * 15 + row % 2 * 3, v, 13, 5);
    }
  }

  function street() {
    rect('#74586f', left, 88, width, 13);
    if (sides) {
      for (let u = -16 + Math.floor(left / 72) * 72; u < right; u += 72) {
        const v = 42 + Math.abs((u + 16) / 72 % 3) * 7;
        rect('#b98986', u, v, 66, 65);
        for (let j = 0; j < 8; j++) rect(j % 2 ? '#84546a' : '#9e6474', u + 7 - j, v - 16 + 2 * j, 52 + 2 * j, 2);
        for (let j = 0; j < 3; j++) {
          rect('#e2b18d', u + 6 + 18 * j, v + 6, 12, 17);
          rect('#625566', u + 8 + 18 * j, v + 8, 8, 13);
        }
      }
      trees();
    }
    rect('#957774', left, 101, width, bottom - 101);
    const brick = ['#c19d8d','#cba991','#b89185','#c5a098'];
    for (let v = sides ? 102 : 222; v < bottom; v += 6) {
      for (let u = -12 + Math.floor(left / 17) * 17 + (v % 4) * 3; u < right; u += 17) {
        rect(brick[rand(4)], u, v, 16, 5);
        rect('#dcc0a4', u + 1, v, 13);
      }
    }
    // The bottom course of cobbles has two pixels left below the crop.
    if (bottom > 225) g.drawImage(source, 85, 224, 231, 1, 85, 225, 231, 2);
    petals(228, bottom, width * (bottom - 228) / 800);
  }

  function veranda() {
    if (sides) {
      rect('#91a383', left, 91, width, 36);
      trees();
      for (let u = Math.floor(left / 16) * 16; u < right; u += 16) {
        rect('#765751', u, 91, 4, 28);
        rect('#c19479', u, 92, 2, 25);
      }
      for (const v of [88, 109]) {
        rect('#775750', left, v, width, 4);
        rect('#dfb295', left, v, width);
      }
      rect('#5e4650', left, 0, width, 15);
      rect('#9d756b', left, 4, width, 5);
      rect('#d6a689', left, 9, width, 2);
    }
    rect('#946f64', left, 117, width, bottom - 117);
    for (let v = sides ? 119 : 218; v < bottom; v += 9) {
      rect('#765a55', left, v, width);
      rect('#c79a7f', left, v + 1, width);
      for (let u = -55 + Math.floor(left / 68) * 68 + (v % 4) * 17; u < right; u += 68) {
        rect('#755b57', u, v + 1, 1, 8);
        rect('#aa8271', u + 8 + rand(12), v + 5, 19);
      }
    }
    rect('#30315c44', left, top, width, height);
  }

  g.save();
  g.translate(x, y);
  g.imageSmoothingEnabled = false;
  if (top < 0 || sides) sky();
  if (lake || wedding) {
    if (sides) shoreline();
    if (top < 0 || sides) canopy();
    if (lake) jetty();
    else aisle();
    flowerBeds();
  } else if (garden) courtyard();
  else {
    if (market) street();
    else veranda();
    for (const u of [0, 42, 316, 358]) {
      const v = u === 0 || u === 358 ? 202 : 216;
      rect('#583544', u, v, 43, 31);
      rect('#a46463', u + 2, v + 9, 38, 20);
    }
  }
  g.restore();
};
