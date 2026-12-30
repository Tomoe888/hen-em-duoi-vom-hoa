(() => {
  const backgrounds = new Map();

  const afternoon = {
    sky: '#ae86ae', mist: '#ffb797', light: '#ffddab', hills: '#74586f',
    far: '#a27289', leaf: '#738362', leafLight: '#a0a26c',
  };
  const evening = {
    night: true, sky: '#23213c', mist: '#5e456d', light: '#ecd3b4', hills: '#3b3153',
    far: '#4e3a5e', grass: '#2c343e', leaf: '#45574f', leafLight: '#6c7360',
  };

  const outfits = {
    elysia: { edge: '#673653', shadow: '#ce6e9d', hair: '#f599c6', bright: '#ffd2ec', skin: '#ffddcc', shirt: '#fff5ef', dark: '#392b40', detail: '#eac78b', eyes: '#70aed6', eyeLight: '#c2e5fa', pupil: '#537897' },
    eden: { edge: '#402139', shadow: '#592d42', hair: '#884459', bright: '#b0667e', skin: '#ffe0c9', shirt: '#4d3047', dark: '#322638', detail: '#f1cb92', eyes: '#e7a642', eyeLight: '#ffe790', pupil: '#ba6a38' },
  };

  function fill(g, color, x, y, w, h) {
    g.fillStyle = color;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  }

  function shape(g, color, x, y, runs) {
    for (const [left, top, width, height = 1] of runs) {
      fill(g, color, x + left, y + top, width, height);
    }
  }

  function prng(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function sky(g, p, x, y, w, h) {
    g.save();
    g.beginPath();
    g.rect(x, y, w, h);
    g.clip();
    const bands = g.createLinearGradient(0, y, 0, y + h);
    bands.addColorStop(0, p.sky);
    bands.addColorStop(0.72, p.mist);
    bands.addColorStop(1, p.light);
    fill(g, bands, x, y, w, h);
    const random = prng(957);
    for (let i = 0; i < 29; i++) {
      const cloudX = x + random() * w;
      const cloudY = y + random() * h * 0.65;
      const width = Math.max(2, Math.round(w * (0.02 + random() * 0.12)));
      g.globalAlpha = p.night ? 0.48 : 0.33;
      fill(g, p.light, cloudX, cloudY, width, 1);
      if (i % 3 === 0) fill(g, p.mist, cloudX + 3, cloudY + 2, width + 4, 1);
    }
    g.globalAlpha = 1;
    const sunX = x + w * 0.8;
    const sunY = y + h * 0.27;
    if (!p.overcast) shape(g, p.light, sunX - 4, sunY, [[2, 0, 5], [1, 1, 7], [0, 2, 9, 4], [1, 6, 7], [2, 7, 5]]);
    if (p.night) {
      for (let i = 0; i < Math.min(w / 3, 45); i++) {
        fill(g, i % 4 === 0 ? '#ffe6b8' : '#a88da9', x + random() * w, y + random() * h * 0.68, 1, 1);
      }
    }
    const step = Math.max(2, Math.floor(w / 42));
    for (let i = 0; i < w; i += step) {
      const farY = Math.round(h * (0.68 + Math.sin(i / w * 27) * 0.08 + Math.sin(i / w * 13) * 0.11));
      const hillY = Math.round(h * (0.8 + Math.sin(i / w * 24 + 1.6) * 0.09));
      fill(g, p.far, x + i, y + farY, step, h - farY);
      fill(g, p.hills, x + i, y + hillY, step, h - hillY);
    }
    g.restore();
  }

  function tree(g, p, x, y, size) {
    fill(g, '#6f4e51', x - 2, y + 2, 5, size + 8);
    fill(g, '#3c3540', x + 1, y + 7, 2, size + 3);
    const random = prng(x * 819 + y);
    for (let row = -size; row <= size; row += 2) {
      const width = Math.round(Math.sqrt(size * size - row * row) * 0.83);
      fill(g, '#292f39', x - width - 2, y + row + 2, width * 2 + 4, 3);
      fill(g, row < 2 ? p.leaf : '#40504a', x - width, y + row, width * 2, 3);
      for (let i = 0; width > 4 && i < 3; i++) {
        fill(g, i === 1 ? p.leafLight : p.leaf, x - width + random() * (width * 2 - 3), y + row, 3, 1);
      }
    }
  }

  function flowers(g, x, y, width, count, seed) {
    const random = prng(seed);
    for (let i = 0; i < count; i++) {
      const left = x + Math.floor(random() * width);
      const top = y + Math.floor(random() * 10);
      fill(g, '#374440', left + 1, top + 2, 1, 4);
      fill(g, '#819474', left - 1, top + 4, 2, 1);
      fill(g, '#778d65', left + 2, top + 3, 2, 1);
      fill(g, ['#f1a7b2', '#e6bc90', '#c585a4', '#d8a8c5'][i % 4], left, top, 3, 2);
      fill(g, '#ffe1a6', left + 1, top + 1, 1, 1);
    }
  }

  function garden(g, p) {
    sky(g, p, 0, 0, 400, 105);
    fill(g, p.grass, 0, 81, 400, 144);
    tree(g, p, 12, 87, 24);
    tree(g, p, 389, 72, 26);
    tree(g, p, 392, 145, 24);
    tree(g, p, 3, 150, 22);
    const random = prng(66);
    for (let i = 0; i < 365; i++) {
      const x = Math.floor(random() * 400);
      const y = 95 + Math.floor(random() * 130);
      fill(g, i % 4 === 0 ? p.leaf : '#536057', x, y, 1 + i % 4, 1);
    }
    for (let x = 0; x < 400; x += 11) {
      if (x > 161 && x < 230) continue;
      fill(g, '#4d3c44', x, 197, 11, 2);
      fill(g, '#936b63', x, 191, 11, 2);
      fill(g, '#b78572', x + 1, 188, 3, 15);
      fill(g, '#deb094', x + 1, 188, 1, 11);
    }
    fill(g, '#3d3940', 155, 200, 77, 25);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        fill(g, ['#78646a', '#997575', '#8b6c6d'][(col + 2 * row) % 3], 157 + col * 15 + row % 2 * 3, 201 + row * 6, 13, 5);
      }
    }
    flowers(g, 7, 205, 134, 26, 15);
    flowers(g, 239, 205, 155, 27, 31);
    flowers(g, 4, 172, 28, 11, 55);
    flowers(g, 367, 172, 30, 11, 77);
  }

  function windowView(g, p, x, y, w, h) {
    fill(g, '#4e2e3e', x - 3, y - 3, w + 6, h + 8);
    fill(g, '#e5aa8c', x - 1, y - 2, w + 2, h + 5);
    sky(g, p, x + 2, y + 1, w - 4, h - 2);
    fill(g, '#e6af99', x + Math.floor(w / 2), y, 2, h);
    fill(g, '#684457', x + Math.floor(w / 2) + 2, y + 1, 1, h - 2);
    fill(g, '#e6af99', x + 1, y + Math.floor(h * 0.64), w - 2, 2);
    fill(g, '#6e4350', x - 5, y + h, w + 10, 4);
    fill(g, '#efb99b', x - 5, y + h, w + 10, 1);
  }

  function curtain(g, x, y, mirror = false) {
    g.save();
    g.translate(x, y);
    g.scale(mirror ? -1 : 1, 1);
    shape(g, '#663e58', 0, 0, [[0, 0, 12, 20], [0, 20, 8, 15], [0, 35, 11, 8]]);
    shape(g, '#b47290', 0, 0, [[0, 1, 10, 17], [0, 18, 7, 16], [0, 34, 9, 7]]);
    shape(g, '#e8a0a9', 0, 0, [[2, 1, 2, 23], [6, 1, 1, 17], [3, 29, 1, 9]]);
    fill(g, '#f1bd92', 0, 26, 8, 2);
    g.restore();
  }

  function pot(g, x, y, color, height = 16) {
    shape(g, '#536753', x, y - height, [[5, 0, 2, height], [0, 3, 5, 3], [7, 5, 6, 3], [1, 8, 4, 3], [7, 10, 6, 2]].filter(row => row[1] < height - 1));
    shape(g, '#90a279', x, y - height, [[5, 0, 2, 2], [0, 3, 4], [8, 5, 4], [2, 8, 3]].filter(row => row[1] < height - 1));
    if (color) shape(g, color, x + 2, y - height - 3, [[2, 0, 4], [1, 1, 6, 2], [2, 3, 4]]);
    shape(g, '#533a42', x, y, [[0, 0, 14, 3], [1, 3, 12, 5], [3, 8, 8]]);
    shape(g, '#c58877', x, y, [[1, 0, 12, 2], [2, 3, 10, 2], [3, 5, 8, 3]]);
    fill(g, '#edab8c', x + 3, y + 3, 1, 4);
  }

  function cup(g, x, y, color) {
    shape(g, '#674556', x, y, [[0, 0, 8, 2], [1, 2, 5, 4], [6, 2, 2, 2], [0, 6, 8]]);
    shape(g, color, x, y, [[1, 1, 5, 3], [2, 4, 3, 2], [6, 2, 1], [1, 6, 6]]);
    fill(g, '#b87c78', x + 2, y + 1, 3, 1);
  }

  // Both bowls use the same silhouettes and glaze on the stall and the piano.
  // The origin is the centre of the foot, just above the shelf.
  function bowl(g, x, y, fish, invitation = false) {
    const ink = '#482c44', cream = '#fff5dc', glaze = fish ? '#428498' : '#b54c69';
    shape(g, ink, x, y, [[-11,-14,23,6],[-10,-8,21,3],[-8,-5,17,3],[-5,-2,11,2]]);
    shape(g, '#d99a83', x, y, [[-10,-13,21,5],[-9,-8,19,3],[-7,-5,15,2],[-4,-2,9]]);
    fill(g, glaze, x-10, y-13, 21, 3);
    fill(g, fish ? '#b5e1d8' : '#ffcfbf', x-8, y-13, 17, 2);
    if (invitation) {
      shape(g, ink, x, y, [[-7,-21,15,11]]);
      fill(g, cream, x-6, y-20, 13, 10);
      shape(g, '#ce9676', x, y, [[-6,-19,2],[5,-19,2],[-4,-18,2],[3,-18,2],[-2,-17,5]]);
      fill(g, '#b64768', x-1, y-17, 3, 3);
    }
    shape(g, cream, x, y, [[-10,-11,21,2],[-9,-9,17,3],[-7,-6,14,2]]);
    shape(g, glaze, x, y, [[-9,-10,19],[-4,-2,9]]);
    if (fish) {
      shape(g, glaze, x, y, [[-5,-7,7,2],[-4,-8,5],[-4,-5,5],[2,-7,3,2],[4,-8,2,4]]);
      fill(g, cream, x-4, y-7, 1, 1);
    } else {
      shape(g, '#7c4059', x, y, [[-5,-9,1,2],[-1,-9,1,2],[-5,-8,5,3],[-3,-7,8,3],[0,-8,4],[5,-6,1,2]]);
      shape(g, '#ffc795', x, y, [[-4,-7,1],[-2,-7,1],[0,-5,4],[4,-6,1]]);
    }
  }

  function potteryStall(g, choice) {
    const ink = '#492d43', brass = '#edb277', jade = '#76b7a7';
    // Stacks of celadon, a vase with flowering branches, then the unmatched pair.
    for (const x of [50, 82]) {
      for (let j=0; j<3; j++) {
        const y = 96 - j * 4;
        shape(g, ink, x, y, [[-8,-3,17,3],[-6,0,13,2]]);
        shape(g, j === 1 ? brass : '#fee4bc', x, y, [[-7,-2,15],[-5,0,11]]);
        fill(g, jade, x-6, y-1, 13, 1);
      }
    }
    shape(g, '#6f9e77', 66, 87, [[0,-12,1,13],[-2,-9,3,2],[-4,-11,2,3],[1,-6,3,2],[4,-8,3,3]]);
    for (const [x,y] of [[62,75],[67,73],[71,78]]) {
      shape(g,'#ffc7bd',x,y,[[-2,-1,5,3],[-1,-2,3,5]]);
      fill(g,brass,x,y,1,1);
    }
    shape(g,ink,66,98,[[-4,-14,9,2],[-3,-12,7,3],[-6,-9,13,7],[-4,-2,9,2]]);
    shape(g,jade,66,98,[[-3,-13,7],[-2,-12,5,4],[-5,-8,11,6],[-3,-2,7]]);
    fill(g,'#fff6d9',62,91,2,4);
    fill(g,brass,61,95,11,1);
    fill(g,'#8d415d',94,98,53,6);
    for(let x=96;x<146;x+=4) fill(g,brass,x,101,2,1);
    bowl(g,108,98,choice === 1);
    bowl(g,133,98,choice !== 1);
    if (choice != null) {
      // Elysia's bowl stays on the left, as in the sixth journal photo.
      shape(g,'#ffd59b',108,101,[[-3,-1,3],[1,-1,3],[-3,0,7,2],[-2,2,5],[-1,3,3],[0,4,1]]);
    }
  }

  function marketStreet(g, p, pottery) {
    sky(g, p, 0, 0, 400, 88);
    const random = prng(313);
    for (let i = 0; i < 6; i++) {
      const x = i * 72 - 16;
      const y = 42 + i % 3 * 7;
      fill(g, '#b98986', x, y, 66, 65);
      for (let row = 0; row < 8; row++) {
        fill(g, row % 2 ? '#84546a' : '#9e6474', x + 7 - row, y - 16 + row * 2, 52 + row * 2, 2);
      }
      for (let w = 0; w < 3; w++) {
        fill(g, '#e2b18d', x + 6 + w * 18, y + 6, 12, 17);
        fill(g, '#625566', x + 8 + w * 18, y + 8, 8, 13);
        fill(g, '#c5938b', x + 11 + w * 18, y + 8, 1, 13);
      }
    }
    fill(g, '#957774', 0, 101, 400, 124);
    for (let y = 102; y < 225; y += 6) {
      for (let x = -12 + (y % 4) * 3; x < 400; x += 17) {
        fill(g, ['#c19d8d', '#cba991', '#b89185', '#c5a098'][Math.floor(random() * 4)], x, y, 16, 5);
        fill(g, '#dcc0a4', x + 1, y, 13, 1);
      }
    }
    tree(g, p, 11, 85, 21);
    tree(g, p, 390, 85, 23);
    // The market stall and bakery frame the lane, leaving the centre open.
    for (const [x, bakery] of [[34, false], [242, true]]) {
      const stripe = bakery ? '#7eaa98' : '#ca7b91';
      const shade = bakery ? '#57847a' : '#9f586e';
      fill(g, '#654755', x, 57, 123, 60);
      fill(g, '#9e7066', x + 3, 62, 117, 49);
      fill(g, '#6f4b51', x + 7, 71, 109, 32);
      for (let i = 0; i < 8; i++) {
        const color = i % 2 ? '#f0d4ab' : stripe;
        const left = x - 4 + i * 16;
        fill(g, color, left + 2, 42, 16, 7);
        fill(g, color, left, 49, 16, 10);
        fill(g, i % 2 ? '#cfb094' : shade, left, 59, 16, 5);
        fill(g, color, left + 2, 63, 12, 2);
      }
      const crates = pottery && !bakery ? 0 : 3;
      for (let i = 0; i < crates; i++) {
        const left = x + 7 + i * 36;
        fill(g, '#4d3541', left, 85, 33, 13);
        for (let n = 0; n < 8; n++) {
          const px = left + 2 + n % 4 * 7;
          const py = 85 + Math.floor(n / 4) * 5 + n % 2;
          if (bakery && i < 2) {
            shape(g, '#e3ac73', px, py, [[1, 0, 4], [0, 1, 7, 3], [1, 4, 5]]);
            fill(g, '#ffe0a0', px + 2, py + 1, 2, 1);
          } else if ((bakery && i === 2) || i === 0) {
            shape(g, '#7e9a68', px, py, [[1, 0, 3, 4], [3, 1, 3, 3], [2, 4, 2]]);
            fill(g, '#b4c488', px + 2, py + 1, 1, 2);
          } else if (i === 1) {
            shape(g, '#e6a05e', px, py, [[2, 0, 3], [0, 1, 7, 3], [1, 4, 5]]);
            fill(g, '#a97552', px + 3, py - 1, 1, 3);
          } else {
            shape(g, '#e8c6a9', px, py, [[2, 0, 3], [1, 1, 5], [0, 2, 7], [3, 3, 2, 2]]);
          }
        }
      }
      fill(g, '#e1b28d', x - 2, 98, 126, 3);
      fill(g, '#976760', x, 101, 123, 15);
      for (let n = 0; n < 12; n++) fill(g, '#795458', x + n * 10, 102, 1, 13);
      fill(g, '#ba8b72', x, 112, 123, 2);
      fill(g, '#664652', x, 116, 123, 2);
    }
    tree(g, p, 191, 75, 15);
    pot(g, 183, 100, '#e5a7ab', 9);
    for (const x of [6, 31, 345, 370]) {
      fill(g, '#67494b', x, 187, 24, 12);
      fill(g, '#bc8870', x + 1, 190, 22, 3);
      flowers(g, x + 1, 178, 18, 11, x);
    }
  }

  function porch(g) {
    const p = { ...afternoon, overcast: true, sky: '#536380', mist: '#b1acbe', hills: '#728191', far: '#8a93a9' };
    sky(g, p, 0, 0, 400, 102);
    fill(g, '#91a383', 0, 91, 400, 36);
    for (const x of [3, 46, 342, 388]) tree(g, p, x, 82 + x % 7, 16 + x % 13);
    for (const x of [25, 58, 147, 231, 304, 364]) flowers(g, x, 94, 29, 9, x);
    // Damp boards, a low railing and the eaves frame the garden view.
    fill(g, '#946f64', 0, 117, 400, 108);
    const random = prng(35);
    for (let y = 119; y < 225; y += 9) {
      fill(g, '#765a55', 0, y, 400, 1);
      fill(g, '#c79a7f', 0, y + 1, 400, 1);
      for (let x = -55 + (y % 4) * 17; x < 400; x += 68) {
        fill(g, '#755b57', x, y + 1, 1, 8);
        fill(g, '#aa8271', x + 8 + random() * 12, y + 5, 19, 1);
      }
    }
    for (const [x, y] of [[22, 149], [183, 168], [351, 135]]) {
      shape(g, '#96a5a0', x, y, [[4, 0, 14], [0, 1, 23, 2], [6, 3, 11]]);
      fill(g, '#c6d4c8', x + 6, y + 1, 8, 1);
    }
    for (let x = 0; x < 400; x += 16) {
      fill(g, '#765751', x, 91, 4, 28);
      fill(g, '#c19479', x, 92, 2, 25);
    }
    for (const y of [88, 109]) {
      fill(g, '#775750', 0, y, 400, 4);
      fill(g, '#dfb295', 0, y, 400, 1);
    }
    for (const x of [18, 370]) {
      fill(g, '#654b47', x, 8, 11, 172);
      fill(g, '#b98b71', x + 2, 10, 6, 168);
      fill(g, '#d2a683', x + 2, 12, 2, 164);
    }
    fill(g, '#5e4650', 0, 0, 400, 15);
    fill(g, '#9d756b', 0, 4, 400, 5);
    fill(g, '#d6a689', 0, 9, 400, 2);
    fill(g, '#a07e71', 335, 15, 1, 17);
    shape(g, '#d1ae86', 330, 32, [[2, 0, 7], [0, 1, 11, 2], [1, 3, 1, 6], [5, 3, 1, 9], [9, 3, 1, 7]]);

    fill(g, '#59473f', 58, 105, 89, 8);
    fill(g, '#765746', 61, 106, 83, 5);
    fill(g, '#764f4a', 58, 112, 89, 13);
    fill(g, '#be8770', 57, 111, 91, 4);
    fill(g, '#d9a38a', 57, 111, 91, 1);
    fill(g, '#ac7864', 61, 118, 83, 4);
    for (const x of [63, 139]) fill(g, '#58463e', x, 124, 5, 3);
    fill(g, '#6e514d', 263, 105, 63, 5);
    fill(g, '#ce9c80', 263, 104, 63, 2);
    for (const x of [268, 318]) fill(g, '#805e52', x, 110, 4, 17);
    // The watering can stays beside the trough.
    shape(g, '#516e70', 153, 113, [[2, 1, 4], [1, 2, 1, 4], [7, 2, 5, 2], [3, 4, 10, 8], [13, 6, 2, 3], [15, 4, 2, 3], [17, 3, 3]]);
    fill(g, '#a7c0af', 157, 118, 7, 2);
  }

  function porchFlowers(g, x, y, variety) {
    for (const [dx, dy] of [[-7, 3], [-2, 0], [3, 4], [7, -2]]) {
      fill(g, '#557051', x + dx, y + dy, 1, 11 - dy);
      shape(g, '#849b69', x + dx, y + dy + 4, [[-3, 0, 3], [1, 2, 3]]);
      const petals = variety === 0 ? '#fff1d5' : '#c198cf';
      shape(g, petals, x + dx - 2, y + dy - 2, [[1, 0, 3], [0, 1, 5, 2], [1, 3, 3]]);
      fill(g, variety === 0 ? '#e1b65f' : '#755385', x + dx, y + dy, 1, 1);
    }
  }

  function workplace(g, p, stream) {
    garden(g, p);
    const trim = stream ? '#edb7d7' : '#dfa672';
    const dark = stream ? '#55385c' : '#442637';
    fill(g, '#382738', 27, 34, 346, 155);
    fill(g, stream ? '#a5759d' : '#763f55', 34, 41, 332, 78);
    for (let x = 37; x < 365; x += 13) {
      fill(g, '#462a4b42', x, 42, 2, 70);
      for (let y = 54; y < 101; y += 16)
        shape(g, '#ffe1b344', x + 6, y, [[1,0,1],[0,1,3],[1,2,1]]);
    }
    fill(g, dark, 34, 104, 332, 15);
    for (const y of [42, 45, 105, 115]) fill(g, trim, 34, y, 332, 1);
    fill(g, stream ? '#ad7987' : '#996453', 34, 119, 332, 63);
    for (let y = 128; y < 181; y += 9) {
      fill(g, '#49273877', 35, y, 330, 1);
      fill(g, '#ffcda338', 35, y + 1, 330, 1);
      for (let x = 43 + (y % 4) * 9; x < 350; x += 46) fill(g, '#49273866', x, y - 8, 1, 8);
    }
    // The woven borders follow the walkable strip of each room.
    const rug = stream ? '#7f587e' : '#722c48';
    for (let x = 69; x < 333; x += 4) fill(g, trim, x, 138, 2, 34);
    for (const [i,c] of [dark,trim,rug,rug,trim,rug].entries()) fill(g,c,75+i,135+i,250-2*i,40-2*i);
    for (let x = 89; x < 318; x += 22)
      for (const y of [145,163]) shape(g,trim+'7a',x,y,[[2,0,1],[1,1,3],[0,2,5],[1,3,3],[2,4,1]]);
    if (stream) streamRoom(g, p);
    else musicStudio(g, p);
    fill(g, '#32234838', 34, 41, 332, 141);
  }

  function desk(g, x, y, w, edge, top) {
    fill(g, '#40243973', x, 119, w, 7);
    fill(g, edge, x+3, y, w-6, 14);
    for (const leg of [x+5,x+w-11]) {
      fill(g,edge,leg,y+7,6,118-y);
      fill(g,top,leg+1,y+9,1,112-y);
      fill(g,top,leg,120,6,2);
    }
    fill(g,edge,x-1,y-1,w+2,7);
    fill(g,top,x,y,w,4);
    fill(g,'#fff1c6',x,y,w,1);
    for (let i=x+9;i<x+w-18;i+=25) {
      fill(g,'#ffffff29',i,y+7,22,6);
      fill(g,top,i+9,y+9,4,1);
    }
  }

  const heartPixels = [[1,0,2],[4,0,2],[0,1,7,2],[1,3,5],[2,4,3],[3,5,1]];
  function streamRoom(g,p) {
    const ink='#493452', pink='#ffc6df', glow='#fff0da';
    windowView(g,p,274,53,68,39);
    curtain(g,267,50);
    curtain(g,349,50,true);
    for (let i=0;i<105;i++) {
      const x=40+i*2, y=47+Math.round(Math.abs(Math.sin(i*Math.PI/52))*7);
      fill(g,ink,x,y,2,1);
      if (i%7===3) {
        fill(g,'#ffd4c24d',x-2,y,7,7);
        fill(g,glow,x,y+1,3,3);
      }
    }
    desk(g,54,103,212,ink,pink);
    desk(g,279,104,69,ink,pink);
    for (const [x,y,w,h] of [[73,63,50,34],[150,65,83,32]]) {
      fill(g,ink,x+w/2-3,94,6,8);
      fill(g,pink,x+w/2-10,101,20,2);
      fill(g,ink,x-2,y-2,w+4,h+4);
      fill(g,pink,x,y,w,h);
      fill(g,'#3d3557',x+2,y+2,w-4,h-5);
    }
    for (let i=0;i<5;i++) {
      const y=68+i*5;
      fill(g,[pink,'#91dada',glow][i%3],78,y,3,3);
      fill(g,'#d5b9e4',84,y,13+(i*7)%17,1);
      fill(g,'#988dbb',84,y+2,7+(i*9)%15,1);
    }
    // A miniature camera preview on the wide monitor.
    fill(g,'#805a8d',154,69,53,23);
    g.save();g.beginPath();g.rect(154,69,53,23);g.clip();
    character(g,181,99,'elysia',1);
    g.restore();
    shape(g,pink,158,73,heartPixels);
    shape(g,'#ffbbce',197,80,heartPixels);
    fill(g,ink,184,58,15,6);
    fill(g,'#a5eff2',190,59,4,4);
    fill(g,ink,191,60,2,2);
    for (let i=0;i<3;i++) fill(g,'#e49ac3',210,70+4*i,16-i*3,2);
    fill(g,ink,161,100,40,5);
    for(let x=163;x<199;x+=3) fill(g,pink,x,101,2,2);
    cup(g,128,96,glow);
    pot(g,52,94,'#ffbdd8');
    // Padded cat-ear chair and a small ring light.
    shape(g,ink,210,87,[[2,0,4,7],[18,0,4,7],[0,5,24,21],[2,26,20,4],[10,30,4,6],[2,36,20,2]]);
    shape(g,'#de83b3',210,87,[[3,2,2,6],[19,2,2,6],[2,7,20,17],[4,24,16,4]]);
    fill(g,pink,215,96,14,14);
    shape(g,'#d869a4',219,100,heartPixels);
    fill(g,ink,251,76,2,26);
    fill(g,ink,245,101,14,2);
    for (const [x,y,w,h] of [[-5,-9,10,3],[-5,6,10,3],[-9,-5,3,10],[6,-5,3,10],[-7,-7,4,4],[3,-7,4,4],[-7,3,4,4],[3,3,4,4]])
      fill(g,glow,252+x,77+y,w,h);
    shape(g,ink,303,72,[[3,0,9,2],[1,2,13,16],[-2,11,2,8],[15,11,2,8],[0,18,15,3],[6,20,3,10],[0,30,15,2]]);
    fill(g,pink,306,75,9,13);
    for(let y=76;y<84;y+=2)fill(g,'#935579',307,y,7,1);
    fill(g,ink,321,96,20,8);
    for(let x=323;x<340;x+=4) fill(g,pink,x,99,2,3);
  }

  function musicStudio(g,p) {
    windowView(g,p,136,52,73,43);
    curtain(g,129,50);curtain(g,216,50,true);
    const ink='#322137', brass='#ecb676', paper='#ffe5b9';
    // Concert calendar, framed records, and the manuscript desk.
    fill(g,ink,61,57,49,46);
    fill(g,brass,63,59,45,42);
    fill(g,paper,65,67,41,32);
    for(let y=70;y<98;y+=6)
      for(let x=68;x<105;x+=6) fill(g,x===86 && y===82?'#d44c62':'#ba877b',x,y,4,4);
    for(let x=68;x<103;x+=7) fill(g,ink,x,55,2,7);
    for(const x of [230,263,296]){
      fill(g,ink,x,49,28,26);
      fill(g,brass,x+1,50,26,24);
      fill(g,'#502e40',x+2,51,24,22);
      shape(g,brass,x+6,53,[[5,0,6],[2,1,12,2],[0,3,16,9],[2,12,12,2],[5,14,6]]);
      shape(g,paper,x+8,54,[[3,0,5],[1,2,4,2],[0,4,3,2],[2,16,8]]);
      fill(g,ink,x+12,58,4,4);
    }
    pot(g,42,113,'#efa3ae',22);
    pot(g,112,114,brass,13);
    desk(g,132,102,85,'#533045','#c89066');
    shape(g,brass,140,79,[[5,0,6,3],[2,3,12,3],[0,6,16,4],[7,10,2,11],[3,21,10,2]]);
    fill(g,'#fff2ba',141,87,14,2);
    cup(g,201,95,paper);
    for(const x of [158,176]) {
      fill(g,paper,x,90,17,13);
      for(let i=0;i<4;i++) fill(g,'#966155',x+2,92+i*2,13,1);
      for(let i=0;i<3;i++) fill(g,ink,x+3+i*4,97-i,2,2);
    }
    // Open lid, brass prop and full keyboard.
    fill(g,'#3b1f3499',239,119,108,7);
    shape(g,ink,239,71,[[79,0,18,4],[67,4,36,4],[49,8,58,4],[30,12,80,4],[13,16,97,4],[4,20,107,4],[0,24,110,13],[0,37,82,7],[5,44,5,11],[72,44,5,11],[100,37,6,16]]);
    for(let i=0;i<12;i++)fill(g,brass,255+i*7,91-i*2,7,1);
    fill(g,brass,327,76,2,20);
    fill(g,'#5b4055',244,96,100,4);
    fill(g,brass,240,103,106,2);
    fill(g,paper,241,107,77,6);
    for(let i=0;i<19;i++) {
      fill(g,'#b58a84',244+i*4,107,1,6);
      if(![2,6].includes(i%7))fill(g,ink,244+i*4,107,2,4);
    }
    fill(g,paper,271,93,20,10);
    for(let y=95;y<102;y+=2)fill(g,'#8b5c5a',273,y,16,1);
    fill(g,ink,281,93,1,10);
    fill(g,ink,263,119,35,9);
    fill(g,'#ae5661',264,120,33,4);
    fill(g,brass,265,124,31,1);
  }
  // Pixel grid anchored at the feet (16, 30). All three views share these layers.
  // Models share a 32-column grid. Round the two edges of each pixel run so
  // smaller guests can stand beside the couple without interpolated colours.
  function pixelBrush(g, size, baseline = 30) {
    return (color, runs, dx = 0, dy = 0) => {
      for (const [left, top, w, h = 1] of runs) {
        const x0 = Math.round((left - 16) * size);
        const y0 = Math.round((top - baseline) * size);
        fill(g, color, x0 + dx, y0 + dy, Math.round((left + w - 16) * size) - x0,
          Math.round((top + h - baseline) * size) - y0);
      }
    };
  }

  function chibiFace(pixels, p, blink) {
    // Soft cheeks and light reflected from the lake in the irises.
    pixels(p.skin, [[9,9,15,7],[10,16,14],[11,17,12],[13,18,8],[15,19,4]]);
    if (blink) {
      pixels(p.edge, [[11,13,4],[12,12,2],[19,13,4],[20,12,2]]);
    } else {
      pixels('#fff7ef', [[11,12,4,3],[19,12,4,3]]);
      pixels(p.edge, [[10,10,1],[11,11,4],[12,12,3,3],[19,11,4],[23,10,1],[19,12,3,3]]);
      pixels(p.eyes, [[12,13,3,2],[19,13,3,2]]);
      pixels(p.eyeLight, [[13,14,2],[20,14,2]]);
      pixels(p.pupil, [[13,13,1],[20,13,1]]);
    }
    pixels('#f3999f', [[10,15,3],[21,15,3]]);
    pixels('#ffbfbb', [[11,16,2],[21,16,2]]);
    // The neutral mouth is centred between the eyes, independent of blinking.
    pixels('#975369', [[16,16,2]]);
  }

  function everydayOutfit(g, pixels, p, ellie, pose, y, size) {
    const { lean = 0, rise = 0, swingX = 0, swingY = 0, grip } = pose;
    const gold = '#e6be84', pearl = '#fff0bd', ink = '#342439';
    const ruby = '#ac3555', lilac = '#9874e2', plum = '#574488';
    // Anchor the soles to the floor and bend the shins halfway to each boot.
    for (const [shin, toe, boot] of [[12,11,pose.left],[18,19,pose.right]]) {
      const { x: dx = 0, y: dy = 0 } = boot || {};
      const kneeX = Math.round((lean + dx) / 2), kneeY = Math.round((dy - rise) / 2);
      // Keep the shin connected even at the far end of a forward step.
      const extension = Math.max(0, dy - kneeY);
      pixels(ink, [[shin,26,4,4 + extension / size]], kneeX, kneeY);
      pixels(p.dark, [[shin+1,27,2,2]], kneeX, kneeY);
      pixels(ink, [[toe,29,4,2]], dx, dy);
      pixels(p.detail, [[toe+1,29,2]], dx, dy);
    }
    g.translate(lean, -rise);
    // Flared coat tails, each with a front and a lining.
    pixels(ink, [[12,18,10,4],[10,20,14,6],[9,21,2,5],[8,24,2,4],[7,27,4,2],[6,29,3],[22,25,3,4],[24,28,3,2]]);
    pixels(ellie ? plum : '#792942', [[10,24,4,3],[9,26,3,2],[8,28,2],[22,24,2,4],[23,27,2,2]]);
    pixels(ellie ? lilac : ruby, [[10,25,2,2],[9,27,2],[8,28,1],[23,27,1]]);
    pixels(ink, [[7,23,3,3],[6,26,3,3],[5,29,4,2],[23,24,2,3],[24,27,2,2],[25,29,3,2]]);
    pixels(ellie ? plum : '#762842', [[8,23,2,3],[7,26,2,2],[6,28,3,2],[23,26,1,2],[24,28,1],[25,29,2]]);
    pixels(ellie ? lilac : ruby, [[9,24,1,2],[8,26,1,2],[7,28,1,2],[24,28,1]]);
    pixels(p.shirt, [[13,21,8,5],[12,25,5,2],[17,25,5,2]]);
    pixels(p.dark, [[14,26,6,2],[13,27,2],[19,27,2]]);
    // The inner wrist stays at the shared hand height during a close-up.
    const innerX = grip == null ? -swingX : -lean;
    const innerY = grip == null ? -swingY : rise + grip - Math.round(y);
    pixels(p.skin, [[10,25,2,2]], swingX, swingY);
    pixels(p.skin, [[21,25,2,2]], innerX, innerY);
    if (ellie) {
      // Asymmetric black and white gloves, violet butterfly knot and gold clasps.
      pixels('#fff9f6', [[6,28,1,2],[7,26,1,2],[8,24,1,2],[22,21,1,4],[23,26,1],[24,27,1,2],[25,29,1]]);
      pixels('#c6b7df', [[21,22,1,3],[14,25,3],[19,24,2],[20,25,1]]);
      pixels(ink, [[10,21,3,3],[11,22,2,3],[13,20,8]]);
      pixels(ink, [[9,25,2,2]], swingX, swingY);
      pixels(gold, [[10,22,1,2],[11,23,1],[17,23,2],[16,25,2]]);
      pixels(gold, [[10,25,2]], swingX, swingY);
      pixels(gold, [[21,24,2]], innerX, innerY);
      pixels(plum, [[12,20,2,3],[14,21,2,2],[12,22,3,2],[13,24,1,2]]);
      pixels(lilac, [[10,19,2],[11,20,2],[12,21,1],[14,21,2],[14,22,1],[12,23,1],[13,24,1]]);
      pixels('#d8bfff', [[10,19,1],[11,20,1],[15,21,1]]);
      pixels(pearl, [[13,21,1,2],[17,23,1]]);
      pixels('#58e0e6', [[13,22,1]]);
    } else {
      // Eden's ruby bow, gold shoulder guards and pointed white waist inset.
      pixels('#3b2836', [[10,21,3,4],[21,21,2,3],[13,24,7,2]]);
      pixels(ruby, [[13,21,3,2],[18,21,3,2],[15,23,1],[18,23,1],[10,24,1],[22,23,1],[12,26,2],[20,26,2]]);
      pixels(gold, [[9,21,2],[11,22,2],[22,21,2],[21,22,1],[14,20,5],[15,21,1,2],[18,21,1,2],[16,23,2],[12,25,3],[19,25,3]]);
      pixels(pearl, [[10,21,1],[22,21,1],[14,20,1],[17,23,1],[12,25,1],[21,25,1]]);
      pixels('#f077b8', [[16,21,2,2]]);
      pixels('#ffecd5', [[16,21,1],[15,25,4],[16,26,2],[10,24,2],[21,24,2]]);
      pixels('#291f2d', [[9,25,2,2]], swingX, swingY);
      pixels('#291f2d', [[22,25,2,2]], innerX, innerY);
    }
  }

  function character(g, x, y, id, facing, size = 1, pose = {}) {
    const p = outfits[id];
    const ellie = id === 'elysia';
    const { blink, lean = 0, rise = 0, costume } = pose;
    g.save();
    g.translate(Math.round(x), Math.round(y));
    if (facing < 0) g.scale(-1, 1);
    const pixels = pixelBrush(g, size);
    const gold = '#e6be84', pearl = '#fff0bd', ink = '#342439';
    const lilac = '#9874e2', plum = '#574488';
    costume?.veil(pixels);
    // The long pink ponytail and wine-coloured waves fall away from the clasped hands.
    g.save();
    g.translate(lean, -rise);
    pixels(p.edge, [[11,1,10],[8,2,16,2],[6,4,20,3],[5,7,22,7],[4,14,22,7],[3,21,23,4],[2,25,8,2],[22,25,4,2]]);
    pixels(p.shadow, [[9,4,15,2],[6,6,19,14],[5,16,20,8],[4,21,7,5],[22,20,3,5]]);
    pixels(p.hair, [[11,2,10],[9,3,14,2],[7,5,18,3],[6,8,20,6],[5,15,3,8],[4,22,3,2],[23,15,2,9]]);
    if (ellie) {
      pixels(p.edge, [[5,17,4,5],[3,19,4,4],[2,22,5,3],[8,17,3,2],[23,17,3,4]]);
      pixels(p.hair, [[6,17,3,3],[4,19,4,3],[3,22,3,3],[5,24,2,2],[23,18,2,5]]);
      pixels('#eb78aa', [[7,18,2,2],[6,20,3,3],[4,23,3,2],[23,20,1,3]]);
      pixels(p.bright, [[6,17,1,3],[5,20,1,2],[4,22,1,1]]);
    } else {
      pixels(p.edge, [[4,15,6,6],[3,19,5,6],[2,23,3,5],[3,27,7,2],[23,16,4,7],[23,22,3,5]]);
      pixels(p.shadow, [[5,14,5,10],[4,20,4,7],[3,24,4,3],[4,26,5,2],[23,17,3,6],[23,23,2,2]]);
      pixels(p.hair, [[5,14,3,7],[4,21,3,4],[4,25,2,1],[23,16,2,5],[24,21,1,2]]);
      pixels(p.bright, [[6,18,1,2],[5,20,1,3],[24,17,1,3]]);
    }

    g.restore();

    if (costume) {
      costume.gown(pixels);
      g.translate(lean, -rise);
    } else {
      everydayOutfit(g, pixels, p, ellie, pose, y, size);
    }

    chibiFace(pixels, p, blink);

    if (ellie) {
      // Petal-cut bangs and the upward curl over the ear.
      pixels(p.shadow, [[9,7,3,3],[11,9,4,2],[15,9,4,3],[19,8,3,2],[23,9,2,6],[7,9,3,7],[8,16,3,2],[24,16,2],[23,17,2]]);
      pixels(p.hair, [[8,7,15,2],[9,9,6],[13,10,2],[15,9,3,2],[18,9,2],[7,11,2,4],[8,14,2,3],[9,16,2],[24,10,2,5],[25,15,2],[24,16,2]]);
      pixels(p.bright, [[12,4,4],[10,5,4],[16,5,2],[19,5,3],[22,6,2],[15,8,1],[9,11,1,3]]);
      pixels('#fff0fa', [[14,4,2],[11,5,2],[19,5,2],[21,6,1]]);
      pixels(p.edge, [[24,5,3],[27,4,1],[26,7,2],[28,5,1,2],[2,11,5],[3,12,4],[4,13,4],[6,14,2]]);
      pixels(p.hair, [[24,6,4],[27,5,1]]);
      pixels(p.skin, [[3,11,4],[4,12,3],[6,13,1]]);
      pixels('#df8297', [[5,12,2]]);
      // Purple feather, gold prongs and an aquamarine central stone.
      pixels(ink, [[9,0,1,2],[8,1,2,3],[7,2,2,4],[6,3,2,6],[5,4,2,6],[4,4,1,4],[7,5,4,2],[6,7,3],[6,8,2]]);
      pixels(plum, [[8,2,1,2],[7,3,1,2]]);
      pixels(lilac, [[9,0,1],[8,1,1,2],[7,3,1]]);
      pixels(gold, [[4,5,1,3],[5,7,1,2],[6,8,1],[6,7,2],[8,6,1],[8,4,2],[10,3,1]]);
      pixels(pearl, [[4,4,1,2],[5,6,1],[7,7,1],[9,4,1]]);
      pixels('#72e9ef', [[6,5,2],[6,6,1]]);
      pixels('#edffff', [[7,5,1]]);
    } else {
      // Side part, long pointed fringe and a soft lock curled towards the cheek.
      pixels(p.shadow, [[8,7,6,2],[9,9,3,4],[10,13,1,2],[11,15,2],[15,8,5,2],[16,10,3,2],[17,12,1],[22,7,3,4],[24,10,2,6],[23,16,3]]);
      pixels(p.hair, [[8,7,5,2],[9,9,2,2],[10,9,2],[12,8,2],[15,7,6,2],[16,9,3],[17,10,1,2],[22,8,2,2],[24,10,2,4],[24,14,3],[24,15,2]]);
      pixels(p.bright, [[10,5,4],[14,4,2],[17,4,4],[18,5,1],[22,6,2],[11,6,1],[9,10,1,3]]);
      pixels('#d9909d', [[11,5,2],[19,4,1]]);
      // Ribbon and wing behind the gold treble-shaped pin.
      pixels(ink, [[3,6,2,4],[2,7,2],[4,9,2,4],[3,13,2],[2,14,3],[6,6,3,5]]);
      pixels(gold, [[3,6,1],[4,7,1,2],[6,5,2],[7,6,2],[9,7,1,2],[6,8,4],[6,9,1,2],[7,10,2],[8,9,1],[5,11,1],[4,12,1],[3,14,2]]);
      pixels(pearl, [[3,6,1],[7,5,1],[8,6,1],[6,8,2],[8,10,1]]);
      pixels(p.skin, [[8,12,2,2],[9,14,1]]);
      pixels(gold, [[8,14,1,2],[7,16,1,2],[9,16,1],[8,18,1]]);
      pixels('#f19bc7', [[8,16,1]]);
      pixels(pearl, [[8,15,1],[8,17,1]]);
    }
    costume?.pin(pixels);
    if (!blink) pixels(ellie ? '#ffcedf' : '#fff9e3', [[12,12,1],[19,12,1]]);
    g.restore();
  }

  function drawCast(g, id) {
    g.clearRect(0, 0, 48, 64);
    character(g, 24, 56, id, id === 'eden' ? -1 : 1, 1.7);
  }

  function glow(g, x, y, radius, color) {
    const ramp = g.createRadialGradient(x, y, 0, x, y, radius);
    ramp.addColorStop(0, color);
    ramp.addColorStop(1, color.slice(0, 7) + '00');
    fill(g, ramp, x - radius, y - radius, radius * 2, radius * 2);
  }

  // Flowers in the foreground frame the walkable area.
  function flowerBoxes(g) {
    for (const x of [0, 42, 316, 358]) {
      const y = x > 10 && x < 350 ? 216 : 202;
      fill(g, '#583544', x, y - 2, 43, 29);
      fill(g, '#bc7e74', x, y, 42, 7);
      fill(g, '#f0c19b', x, y, 42, 1);
      fill(g, '#a46463', x + 2, y + 9, 38, 20);
      for (let stem = 0; stem < 15; stem++) {
        const left = x + stem * 3;
        const top = y - Math.round(9 + 5 * Math.sin(stem * 8 + x));
        fill(g, '#35404a', left - 2, top, 5, y - top + 1);
        shape(g, '#77885c', left, top, [[-3, 3, 3, 2], [2, 2, 3, 2], [0, 1, 1, 6]]);
        shape(g, '#b4bb78', left, top, [[-3, 3, 2], [2, 2, 2]]);
        if (stem % 2) continue;
        shape(g, ['#e96e93', '#ffcdab', '#f4afc3'][stem % 3], left, top, [[-2, -1, 5, 2], [-1, -2, 3, 4]]);
        fill(g, '#fff8c2', left, top - 1, 1, 2);
      }
    }
  }

  function market(g, pottery) {
    marketStreet(g, afternoon, pottery);
    // Festival bunting, hung across the shopfronts.
    for (let x = 0; x < 400; x++) {
      const y = 6 + Math.round(25 * Math.abs(Math.sin(x * Math.PI / 200)));
      fill(g, '#71475b', x, y, 1, 1);
      if (x % 16 === 8) {
        const color = ['#f58c97', '#fce4b2', '#9cc8b2', '#e5a2c8'][Math.floor(x / 16) % 4];
        for (let i = 0; i < 5; i++) fill(g, color, x - 4 + i, y + 1 + i * 2, 9 - 2 * i, 2);
      }
    }
    for (const x of [35, 365]) {
      shape(g, '#59344a', x, 70, [[-1, 0, 3, 6], [-5, 4, 11, 4], [-9, 8, 19, 3], [-7, 11, 15, 18], [-9, 29, 19, 3], [-3, 32, 7, 52], [-6, 84, 13, 6], [-9, 90, 19, 3]]);
      fill(g, '#f79569', x - 5, 81, 11, 17);
      fill(g, '#ffe7a0', x - 4, 82, 9, 15);
      fill(g, '#915667', x - 2, 104, 2, 48);
      glow(g, x, 91, 27, '#ffd679ad');
      pot(g, x - 17, 159, '#ffb6b2');
      pot(g, x + 3, 161, '#fff7bf', 11);
    }
    flowerBoxes(g);
    glow(g, 206, 55, 93, '#ffe4ad4f');
  }

  function rainyPorch(g) {
    porch(g);
    for (let i = 0; i < 6; i++) porchFlowers(g, 66 + i * 14, 94 + i % 3 * 2, i % 2);
    cup(g, 283, 97, '#f5c7ce');
    cup(g, 295, 97, '#ffe3a9');
    fill(g, '#30315c44', 0, 0, 400, 225);
    // A folded umbrella rests against the rail.
    shape(g, '#4f3451', 39, 114, [[0, 1, 9, 2], [0, 3, 2, 6], [7, 3, 2, 50], [1, 8, 3, 2]]);
    for (let i = 0; i < 36; i++) {
      const width = 7 - Math.floor(i / 6);
      fill(g, '#643455', 47 - width, 126 + i, width * 2 + 1, 1);
      fill(g, '#db6688', 48 - width, 126 + i, width * 2 - 1, 1);
      fill(g, '#ffacc0', 48 - width, 126 + i, 1, 1);
    }
    fill(g, '#fada9b', 41, 140, 13, 2);
    for (const x of [52, 350]) {
      const y = x === 52 ? 42 : 61;
      fill(g, '#493449', x, 15, 1, y - 15);
      shape(g, '#593547', x, y, [[-3, 0, 7, 2], [-8, 2, 17, 4], [-10, 6, 21, 2], [-8, 8, 17, 15], [-10, 23, 21, 3]]);
      fill(g, '#ee9958', x - 6, y + 8, 13, 15);
      fill(g, '#ffe698', x - 4, y + 9, 9, 13);
      fill(g, '#fff9c8', x - 2, y + 12, 5, 8);
      glow(g, x, y + 14, 50, '#ffcb7e94');
      glow(g, x, 167, 68, '#ffbb6c56');
    }
    flowerBoxes(g);
  }

  function room(g, stream) {
    workplace(g, evening, stream);
    if (stream) {
      glow(g, 189, 81, 66, '#b6a1ff68');
      glow(g, 252, 77, 34, '#fff1bf63');
      glow(g, 95, 80, 40, '#ff9ad452');
    } else {
      glow(g, 148, 89, 62, '#ffb1469c');
      glow(g, 285, 113, 56, '#ffae6748');
      glow(g, 168, 66, 40, '#8a94fa36');
    }
  }

  // The pottery counter is empty until the two bowls are painted for this save.
  function still(place, pottery) {
    const key = pottery ? 'pottery' : place;
    if (!backgrounds.has(key)) {
      const layer = document.createElement('canvas');
      layer.width = 400;
      layer.height = 225;
      const g = layer.getContext('2d');
      if (place === 'market') market(g, pottery);
      else if (place === 'porch') rainyPorch(g);
      else room(g, place === 'stream');
      backgrounds.set(key, layer);
    }
    return backgrounds.get(key);
  }

  // The same doodle appears on the calendar and in the seventh instant print.
  function calendarPage(g, x, y, scale = 1) {
    const ink = '#61354e', rose = '#bd4168';
    const r = (c,a,b,w=1,h=1) => fill(g,c,x+a*scale,y+b*scale,w*scale,h*scale);
    r('#fff0cd',0,0,20,16);
    // A circled 2, next to Elysia's sketch of the two of them under a quilt.
    r(rose,2,0,5); r(rose,2,8,5); r(rose,0,2,1,5); r(rose,8,2,1,5);
    for(const a of [1,7]) { r(rose,a,1); r(rose,a,7); }
    for(const b of [2,4,6]) r(ink,3,b,3);
    r(ink,5,3); r(ink,3,5);
    for(const [a,b,c] of [[13,3,'#853d5e'],[7,5,'#f288b7']]) {
      r(ink,a+1,b,5,7); r(ink,a,b+1,7,5);
      r(c,a+1,b+1,5,4); r('#ffdcc1',a+1,b+3,5,3); r(c,a+3,b+3);
      r(ink,a+2,b+4); r(ink,a+4,b+4);
    }
    r(ink,4,12,15,3); r(ink,6,11,9); r(ink,12,10,6);
    r('#ae7caa',5,13,13,2); r('#ecc5df',6,12,6); r('#ecc5df',12,11,5);
    for(const a of [6,10,14]) r('#fff8ea',a,13,2);
  }

  function newYearInvitation(g, choice, photographed) {
    // The cat bowl weighs down the envelope. The fish bowl holds it upright.
    if (choice === 0) {
      fill(g,'#824852',295,94,30,8);
      fill(g,'#ffdfa8',296,95,28,6);
      shape(g,'#bc6b65',318,96,[[0,0,5],[-2,1,4],[-3,2,3,2]]);
    }
    bowl(g,306,98,choice === 1,choice === 1);
    if (photographed) return calendarPage(g,65,67,2);
    fill(g,'#ffe5b9',79,81,18,6);
    for (const x of [81,90]) {
      shape(g,'#d6416a',x,81,[[0,0,2],[3,0,2],[0,1,5,2],[1,3,3],[2,4,1]]);
    }
  }

  function ambience(g, t, place) {
    if (place === 'porch') {
      for (let i = 0; i < 112; i++) {
        const y = 15 + ((i * 11 + t * (124 + i % 5 * 14)) % 92);
        const x = (i * 89 - y * .22 + 400) % 400;
        if (x < 30 || x > 368) continue;
        fill(g, '#dce6ff71', x, y, 1, 3);
        fill(g, '#dce6ff41', x - 1, y + 3, 1, 2);
      }
      for (const [x, y] of [[28, 151], [194, 170], [362, 137]]) {
        const r = Math.floor((t * 12 + x) % 9);
        shape(g, '#fde7eaa1', x, y, [[-r, 0, 2], [r, 0, 2]]);
      }
      for (const x of [286, 298]) {
        for (let i = 0; i < 14; i++) fill(g, '#fff3e667', x + Math.sin(i * .6 + t * 3), 96 - i, 1, 1);
      }
    } else if (place === 'market') {
      for (let i = 0; i < 26; i++) {
        const y = (i * 27 + t * (10 + i % 9)) % 225;
        const x = (i * 137 + Math.sin(t + i) * 7 + y * .32) % 400;
        fill(g, '#ffc4cb', x, y, 3, 1);
        fill(g, '#fce4c6', x + 1, y - 1, 2, 1);
      }
    } else if (place === 'studio') {
      for (let i = 0; i < 3; i++) {
        const dy = (t * 8 + i * 9) % 27;
        const x = 268 + i * 11 + Math.sin(dy * .26) * 2;
        shape(g, '#ffe59d', x, 85 - dy, [[2, 0, 1, 5], [3, 0, 2], [0, 4, 3, 2]]);
      }
    } else if (place === 'stream') {
      for (let i = 0; i < 6; i++) {
        const h = 2 + Math.round(2 + 2 * Math.sin(t * 4 + i * 2));
        fill(g, '#95dcde', 210 + i * 3, 91 - h, 2, h);
      }
    }
  }

  const depthReach = 4.5;

  function createMotion(place, position) {
    const gait = reach => ({
      reach, distance: 0, amount: 0, dx: 0, dy: 0,
      support: 1, plantX: 0, plantY: 0, settle: 1,
    });
    // Restore scene coordinates only. Both actors start with their feet down.
    const { x, y } = position || {};
    const valid = Number.isFinite(x) && Number.isFinite(y) &&
      Math.abs(x) <= 42 && onFloor(place, y) === y;
    return { x: valid ? x : 0, y: valid ? y : 0, elysia: gait(7), eden: gait(8) };
  }

  function onFloor(place, y) {
    const inside = place === 'studio' || place === 'stream';
    return Math.max(-20, Math.min(inside ? 11 : 20, y));
  }

  // Eden gives way only when Elysia would come within 38 pixels.
  const edenX = (x, close) => close ? 219 + Math.max(0, x) : 224 + Math.max(0, x - 10);

  function advanceGait(gait, dx, dy, dt) {
    const distance = Math.hypot(dx, dy);
    if (!distance) {
      // First lower the free boot, then bring the trailing boot alongside it.
      if (gait.settle === 1) return;
      const remaining = 1 - gait.settle;
      gait.settle = Math.min(1, gait.settle + dt / 110);
      // A short tap must keep the animation running until both feet are down.
      gait.amount *= (1 - gait.settle) / remaining;
      return;
    }
    if (gait.settle >= .5) {
      gait.plantX = gait.plantY = 0;
      gait.support *= -1;
    }
    gait.settle = 0;
    // The planted boot stays at the same world pixel, even on a turn.
    // A step into the scene is foreshortened compared with a side step.
    gait.plantX -= dx;
    gait.plantY -= dy;
    const radius = Math.hypot(gait.plantX / gait.reach, gait.plantY / depthReach);
    if (radius > 1) {
      // Transfer weight at full extension, carrying sub-frame travel forward.
      const stride = Math.hypot(dx / gait.reach, dy / depthReach);
      const landing = (2 - radius) / stride;
      gait.plantX = dx * landing;
      gait.plantY = dy * landing;
      gait.support *= -1;
    }
    const turn = gait.amount ? 1 - Math.exp(-dt / 36) : 1;
    gait.dx += (dx / distance - gait.dx) * turn;
    gait.dy += (dy / distance - gait.dy) * turn;
    gait.distance += distance;
    gait.amount = Math.min(1, gait.amount + distance / 5);
  }

  function step(position, place, direction) {
    const {x,y} = position;
    const dx = direction === 'a' ? -6 : direction === 'd' ? 6 : 0;
    const dy = direction === 'w' ? -4 : direction === 's' ? 4 : 0;
    position.x = Math.max(-42, Math.min(42,x+dx));
    position.y = onFloor(place,y+dy);
    return x !== position.x || y !== position.y;
  }

  function move(motion, place, close, dx, dy, elapsed) {
    const dt = Math.min(elapsed, 75);
    const { x, y } = motion;
    const speed = .065 * (.7 + .3 * motion.elysia.amount);
    const step = dt * speed / Math.max(1, Math.hypot(dx, dy));
    motion.x = Math.max(-42, Math.min(42, x + dx * step));
    motion.y = onFloor(place, y + dy * step);
    advanceGait(motion.elysia, motion.x - x, motion.y - y, dt);
    const shift = place === 'stream' ? 0 : edenX(motion.x, close) - edenX(x, close);
    const depth = close && place !== 'stream' ? motion.y - y : 0;
    advanceGait(motion.eden, shift, depth, dt);
    return motion.x !== x || motion.y !== y;
  }

  function actor(g, id, x, y, t, gait, grip) {
    const ellie = id === 'elysia';
    const facing = ellie ? 1 : -1;
    const { amount = 0, dx = 0, dy = 0, reach = 7, support = 1,
      plantX = 0, plantY = 0, settle = 1 } = gait || {};
    const radius = Math.hypot(plantX / reach, plantY / depthReach);
    const lift = Math.cos(Math.PI * radius / 2) * amount;
    function boot(side) {
      const planted = side === support;
      const offset = planted ? Math.min(1, 2 - 2 * settle) : -Math.max(0, 1 - 2 * settle);
      const height = planted ? (settle > .5 ? 2 * radius * Math.sin(Math.PI * offset) : 0)
        : -offset * lift * (ellie ? 3.5 : 3);
      // Round once in world coordinates. Only the sprite's X axis is mirrored.
      return {
        x: facing * (Math.round(x + offset * plantX) - Math.round(x)),
        y: Math.round(y + offset * plantY - height) - Math.round(y),
      };
    }
    const breath = ellie ? Math.sin(t * 2.1) : Math.sin(t * 1.66 + 1.2);
    const blink = ellie ? (t + 1) % 3.9 < .12 : (t + 2.6) % 4.8 < .14;
    const swing = -support * Math.sign(plantX * dx + plantY * dy) * radius * amount * (ellie ? 2.6 : 2);
    character(g, x, y, id, facing, 2, {
      blink: blink || grip != null, grip, left: boot(1), right: boot(-1),
      lean: Math.round(facing * dx * amount),
      rise: Math.round((1 - amount) * .65 * breath + lift * (ellie ? 2 : 1.35)),
      swingX: Math.round(facing * dx * swing),
      swingY: Math.round((dy * .65 + .35) * swing),
    });
  }

  function drawHeart(g, x, y) {
    g.save();
    g.translate(Math.round(x), Math.round(y));
    g.scale(2, 2);
    shape(g, '#883252', -3, -2, heartPixels);
    shape(g, '#ff78a0', -3, -3, heartPixels);
    fill(g, '#ffe8ed', -2, -2, 2, 1);
    g.restore();
  }

  function anchors(place,x,y,close) {
    const alone = place === 'stream';
    const inside = alone || place === 'studio';
    const depth = onFloor(place,y);
    const baseY = inside ? 167 : 181;
    const left = (alone ? 200 : close ? 181 : 176) + x;
    const right = edenX(x, close);
    const foot = baseY + depth;
    const edenFoot = close ? foot : baseY;
    return {left,right,foot,edenFoot};
  }

  function paint(g, time, place, { x = 0, y = 0, elysia, eden, close = false, heart = false,
    chapter, bowlChoice, photographed } = {}) {
    const t = time / 1000;
    const alone = place === 'stream';
    const depth = onFloor(place, y);
    const py = Math.round(depth);
    g.save();
    g.imageSmoothingEnabled = false;
    if (place === 'lake' || place === 'proposal') {
      window.paintLake(g, time, place === 'proposal');
    } else {
      const pottery = chapter === 6 && place === 'market';
      g.drawImage(still(place, pottery), 0, 0);
      if (pottery) potteryStall(g, bowlChoice);
      if (chapter === 7 && place === 'studio') newYearInvitation(g, bowlChoice, photographed);
      ambience(g, t, place);
    }

    const {left,right,foot,edenFoot} = anchors(place,x,y,close);
    const together = close && !alone && Math.round(right) - Math.round(left) <= 39;
    const grip = together ? Math.round(foot) : null;
    const shadow = (x, y) => shape(g, '#513a4c80', Math.round(x), Math.round(y), [[-18,-2,36,6],[-22,0,44,2]]);
    shadow(left, foot);
    if (!alone) shadow(right, edenFoot);
    const ellie = () => actor(g, 'elysia', left, foot, t, elysia, grip);
    if (py < 0) ellie();
    if (!alone) actor(g, 'eden', right, edenFoot, t, eden, grip);
    if (py >= 0) ellie();
    if (together) {
      const center = Math.round((Math.round(left) + Math.round(right)) / 2);
      const hands = grip - 10;
      shape(g, '#63354c', center, hands, [[-8, 0, 17, 5], [-3, 5, 7, 1]]);
      fill(g, '#fff2e6', center - 8, hands, 6, 4);
      fill(g, '#593042', center + 2, hands, 6, 4);
      fill(g, '#f5bc96', center + 2, hands, 2, 4);
      fill(g, '#ffdcc7', center - 3, hands + 1, 6, 4);
    }
    if (heart) {
      const xHeart = alone ? left : (left + right) / 2;
      const yHeart = Math.min(edenFoot, foot) - 71 + Math.sin(t * 3) * 2;
      glow(g, xHeart, yHeart, 18, '#ffb4b15c');
      drawHeart(g, xHeart, yHeart);
    }
    g.restore();
  }

  window.pixelScene = { createMotion, step, move, drawCast, paint, anchors, calendarPage,
    pixelBrush, chibiFace, character };
})();
