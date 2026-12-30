// Hẹn Em Dưới Vòm Hoa • A portrait on the wooden pier, 400 × 225.
(() => {
  // Face positions in keyboard navigation order.
  const guests = [
    ['Aponia', 23, 99], ['Su', 65, 94], ['Kevin', 105, 90],
    ['Kalpas', 295, 90], ['Kosma', 335, 94], ['Vill-V', 377, 99],
    ['Hua', 23, 157], ['Sakura', 66, 155], ['Griseo', 109, 154],
    ['Mobius', 300, 154], ['Pardofelis', 356, 157],
  ].map(([name, x, y]) => ({ name, x, y }));
  window.weddingGuests = guests;

  let g;
  const ink = '#452d4a', gold = '#efbb72', sun = '#fff3c5', white = '#fffaf0';
  const skin = '#ffdfcf';
  const rect = (c, x, y, w = 1, h = 1) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  function bits(c, runs) {
    for (const run of runs) rect(c, ...run);
  }
  function oval(c, x, y, rx, ry = rx) {
    for (let j = -ry; j <= ry; j++) {
      const half = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.35)) ** 2));
      rect(c, x - half, y + j, 1 + 2 * half);
    }
  }
  function line(c, x, y, x2, y2, size = 1) {
    const n = Math.max(1, Math.abs(x2 - x), Math.abs(y2 - y));
    for (let i = 0; i <= n; i++) {
      rect(c, x + (x2 - x) * i / n, y + (y2 - y) * i / n, size, size);
    }
  }
  function star(x, y, c = sun) {
    rect(c, x - 2, y, 5);
    rect(c, x, y - 3, 1, 7);
    rect(white, x, y);
  }
  function shine(x, y, r) {
    for (let i = 3; i > 0; i--) oval('#ffb66c17', x, y, r * i);
  }
  function rose(x, y, ivory = false) {
    const a = ivory ? '#cb9085' : '#a64369', b = ivory ? '#ffdbad' : '#f17c97';
    const c = ivory ? white : '#ffd8cf';
    rect(a, x - 2, y, 5, 3);
    rect(b, x - 3, y - 1, 7, 3);
    rect(c, x - 2, y - 2, 5, 2);
    rect(c, x - 2, y, 1, 2);
    rect(a, x, y, 2);
    rect(sun, x - 1, y, 1);
  }
  function bloom(x,y,ivory) {
    const colors=ivory ? ['#bc777d','#ffbd9e','#ffe9c8','#fffbed'] : ['#962e5b','#e55884','#ffa2b8','#ffe5e0'];
    for (const s of [-1,1]) {
      oval(colors[0],x+3*s,y+1,4,4);
      oval(colors[1],x+3*s,y,4,4);
      oval(colors[2],x+3*s,y-2,3,3);
      rect(colors[3],x+3*s-1,y-4,3);
    }
    oval(colors[0],x,y,4,3);
    oval(colors[1],x,y-1,3,2);
    rect(colors[3],x-2,y-2,4);
    rect(colors[2],x-2,y+1,5);
    rect(sun,x,y,2);
    rect(colors[3],x-5,y,2,2);
  }
  function skyBand(y, h, start, end) {
    const band = g.createLinearGradient(0, y, 0, y + h);
    band.addColorStop(0, start);
    band.addColorStop(1, end);
    rect(band, 0, y, 400, h);
  }

  function landscape(party, ivory) {
    let seed = 8373;
    function rand(max) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor((seed / 4294967296) * max);
    }
    skyBand(0, 82, party ? '#252254' : '#90c6e0', party ? '#f79294' : '#ffdfb7');
    for (let i = 0; i < 65; i++) {
      const x = rand(400), y = rand(65);
      rect(party ? '#f9abb54a' : '#fff1db81', x, y, 4 + rand(35));
      if (party) rect('#fff4ce', x, rand(45));
    }
    // The moon sits outside the arch. At dusk the lake catches its light.
    shine(278, 22, 7);
    oval(party ? '#fff0de' : sun, 278, 22, 8);
    if (party) oval('#65436c', 275, 19, 7);
    for (let layer = 0; layer < 3; layer++) {
      const hills = party ? ['#9c617e', '#694c73', '#423962'] : ['#cca3b7', '#9c96ac', '#738e94'];
      for (let x = 0; x < 400; x += 2) {
        const y = Math.round(57 + layer * 9 + Math.sin(x / 31 + layer) * 6 + Math.sin(x / 11 - layer) * 2);
        rect(hills[layer], x, y, 2, 84 - y);
      }
    }
    skyBand(82, 42, party ? '#cb7d97' : '#cbdbcb', party ? '#594e85' : '#77a6ad');
    for (let i = 0; i < 120; i++) {
      rect('#fff2d64d', rand(400), 82 + rand(35), 3 + rand(13));
      if (i < 22) rect('#ffe9b7a8', 249 + rand(19), 83 + rand(28), 3 + rand(9));
    }
    const leaf = party ? ['#2a2a48', '#454065', '#625879'] : ['#415564', '#627873', '#92a576'];
    const tree = party ? ['#462d55', '#784069', '#a55577', '#db858e'] : ['#886180', '#c57797', '#ee9fb4', '#ffd4c5'];
    // Each side uses the same trellis, with independently scattered blossoms.
    for (let side = 0; side < 2; side++) {
      g.save();
      if (side) { g.translate(399, 0); g.scale(-1, 1); }
      line(ink, -3, 115, 19, 13, 13);
      line('#654258', 7, 115, 25, 9, 6);
      line(ink, 14, 65, 58, 28, 5);
      line('#69445c', 18, 65, 61, 27, 2);
      for (let z = 0; z < 2; z++) {
        for (let i = 0; i < 46; i++) {
          const x = rand(111), y = rand(28) - x * .37 + z * 3;
          oval(tree[z], x, y + 9, 18, 13);
          oval(tree[z + 1], x - 1, y + 3, 16, 10);
          oval(tree[z + 2], x + 3, y, 9, 5);
        }
      }
      for (let i = 0; i < 170; i++) rect(tree[rand(4)], rand(110), rand(42) - rand(26), 3, 2);
      for (let i = 0; i < 22; i++) {
        const x = rand(133), y = rand(10) + 91;
        oval(leaf[0], x, y + 2, 17, 13);
        oval(leaf[1], x, y, 17, 11);
        oval(leaf[2], x, y - 6, 13, 4);
      }
      // Suspended strings of warm bulbs.
      for (let x = 0; x < 161; x++) {
        const y = Math.round(19 + 32 * Math.sin(x / 160 * Math.PI));
        rect('#684057', x, y);
        if (x % 17 === 9) {
          rect('#694858', x, y, 1, 4);
          shine(x, y + 5, party ? 3 : 2);
          oval('#ffcb84', x, y + 5, 2);
          rect(white, x - 1, y + 4, 2, 3);
        }
      }
      g.restore();
    }
    // The pier, with a carpet that broadens towards the viewer.
    const wood = party ? ['#412e48', '#694055', '#825261'] : ['#8c5860', '#bc8078', '#d69886'];
    rect(wood[0], 0, 115, 400, 110);
    for (let y = 115; y < 225; y += 11) {
      rect(wood[1], 0, y, 400, 10);
      rect(wood[2], 0, y, 400);
      for (let i = 0; i < 32; i++) rect(wood[2], rand(400), y + 1 + rand(9), rand(15));
      for (let x = rand(91); x < 400; x += 91) rect(wood[0], x, y, 2, 10);
    }
    for (let y = 115; y <= 224; y++) {
      const w = Math.round(41 + (y - 115) * .44);
      rect('#6f3454', 199 - w, y, 2 * w + 3);
      rect('#fac786', 201 - w, y, 2 * w - 1);
      rect(party ? '#973454' : '#c75671', 203 - w, y, 2 * w - 5);
      for (const sign of [-1, 1]) rect('#ffca928c', 200 + (w - 7) * sign, y);
    }
    for (let i = 0; i < 90; i++) {
      const x = rand(400), y = 122 + rand(103);
      rect('#f99ab1', x, y, 3);
      rect('#ffdfd0', x - 1, y - 1, 2);
    }
    for (let y=119; y<225; y+=10) {
      const w=Math.round(41+(y-115)*.44);
      for (const side of [-1,1]) {
        const x=200+side*(w-8);
        bits('#ffd39c',[[x,y-2,1,5],[x-1,y-1,3,3],[x-3,y,7]]);
        rect('#c66771',x,y);
      }
    }
    // The wedding arch, gauze curtains and intertwined rings.
    for (const x of [133, 267]) {
      rect('#7b4755', x - 6, 68, 13, 69);
      rect(gold, x - 5, 68, 11, 68);
      rect(sun, x - 2, 68, 3, 68);
      for (let i = 0; i <= 82; i++) {
        const dx = Math.round((x < 200 ? 1 : -1) * (i < 50 ? (50 - i) ** 2 / 140 : (i - 50) / 5));
        const w = Math.abs(i - 50) >> 2;
        rect('#ffe1ded9', x + dx - w, 50 + i, w * 2 + 2);
        rect('#fff9ef', x + dx - w, 50 + i, 2);
        rect('#fff5ed', x + dx + Math.round(w / 2), 50 + i, 2);
      }
      rect(ink, x - 9, 134, 19, 3);
      rect(gold, x - 9, 132, 19, 3);
      rect(sun, x - 7, 131, 15, 2);
      rect(gold, x - 7, 98, 14, 4);
      rose(x, 100, ivory);
    }
    for (let x = -68; x <= 68; x++) {
      const y = Math.round(82 - Math.sqrt(68 ** 2 - x ** 2) * .79);
      rect('#764952', 200 + x, y, 1, 7);
      rect(gold, 200 + x, y, 1, 5);
      rect(sun, 200 + x, y + 3, 1, 2);
    }
    for (const x of [194, 206]) {
      rect(gold, x, 28, 1, 16);
      for (let i = 0; i < 80; i++) {
        const a = i * Math.PI / 40;
        const dx = x + Math.cos(a) * 9, dy = 54 + Math.sin(a) * 9;
        rect('#925151', dx - 2, dy - 2, 5, 5);
      }
      for (let i = 0; i < 80; i++) {
        const a = i * Math.PI / 40;
        const dx = x + Math.cos(a) * 9, dy = 54 + Math.sin(a) * 9;
        rect(gold, dx - 1, dy - 1, 3, 3);
        rect(i > 37 ? white : sun, dx - 1, dy - 1, 2);
      }
    }
    // Let one band pass over the other at the lower crossing.
    for (let j=0; j<7; j++) {
      const x=203-j, y=58+Math.round(j*.72);
      rect('#934b54',x-1,y-2,3,5);
      rect(gold,x-1,y-1,3,3);
      rect(sun,x-1,y-1,2);
    }
    bits('#935150',[[201,40,11,4],[203,44,7,2],[205,46,3]]);
    bits('#9bcae6',[[202,40,9,3],[203,43,7],[205,44,3]]);
    bits('#fffaff',[[204,39,5],[203,40,3],[206,41,3],[205,42,2],[206,43]]);
    star(188, 47, white); star(215, 55, white);
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i <= 68; i++) {
        const a = Math.PI * i / 68;
        const x = 200 + Math.cos(a) * 67, y = 78 - Math.sin(a) * 54;
        const rx = x + rand(13) - 6, ry = y + rand(12) - 6;
        if (!pass) {
          oval('#3d5154', x, y, 9, 8);
          oval('#597366', x, y - 1, 8, 6);
        } else if (pass === 1) {
          oval('#819567', rx, ry, 4, 3);
          line('#bad185', rx, ry, rx + 4, ry - 3, 2);
        } else {
          rose(rx, ry, i % 4 ? ivory : !ivory);
          if (i % 2 === 0) rose(x, y + 3, i % 6 === 0 ? !ivory : ivory);
          rect(sun, rx - 5, ry + 2, 2, 2);
        }
      }
    }
    // Wisteria, peonies and sprigs break up the small repeating rose pattern.
    for (const side of [-1,1]) {
      for (let i=0; i<12; i++) {
        const dx=49+i, x=200+side*dx;
        const y=78-Math.round(54*Math.sqrt(1-(dx/67)**2));
        for (let j=0;j<8+rand(9);j+=2) {
          rect('#54705a',x,y+j);
          if (i%3===0) rect(j<8?'#bb83b1':'#f2bfdd',x-(j%4===0?1:0),y+j,2,2);
        }
      }
      for (const [dx,y] of [[14,24],[38,33],[60,53],[67,77]]) {
        const x=200+side*dx;
        for (const s of [-1,1]) {
          line('#436555',x+2*s,y+2,x+8*s,y-5,3);
          line('#b7c783',x+1*s,y+2,x+9*s,y-6);
          rose(x+6*s,y+3,!ivory);
        }
        bloom(x,y,ivory);
      }
    }
    bloom(200,21,!ivory);
    // Flower beds framing the foreground.
    for (let x = -4; x < 419; x += 6) {
      if (x > 97 && x < 303) continue;
      const y = 194 + Math.min(x, 400 - x) * .25 + rand(6);
      oval(leaf[0], x, y + 20, 16, 26);
      oval(leaf[1], x, y + 10, 13, 12);
      for (let j = 0; j < 7; j++) {
        const dx = x + rand(14), dy = y - 3 + rand(28);
        line(leaf[2], dx, dy, dx - 4, dy - 4, 2);
        if (j % 2) rose(dx - 5, dy - 4, rand(4) ? ivory : !ivory);
      }
    }
  }

  // Hair outline, shadow, base, sheen, eyes, formal wear and accent.
  const colors = {
    Aponia:     ['#503745','#a17b77','#ddc1af','#fff0da','#4895b5','#f9f2e8','#4285ac'],
    Su:         ['#38343f','#686360','#a19f96','#dfdacd','#48bcb0','#30283a','#27b5a9'],
    Kevin:      ['#474460','#969dc1','#e1e7fa','#ffffff','#57a1da','#322d45','#0ebedd'],
    Kalpas:     ['#413340','#95868b','#d8cdd1','#fff8f2','#f79448','#302635','#f0b961'],
    Kosma:      ['#282733','#2c3b3a','#475f54','#829482','#f08b52','#425549','#b9bcb6'],
    'Vill-V':   ['#503441','#9d826c','#e6d9bd','#fff3d7','#e479a9','#4a3338','#dbab6b'],
    Hua:        ['#2e2545','#504977','#8185b1','#b6c4eb','#31c8e2','#384472','#8498db'],
    Sakura:     ['#672b54','#d75890','#ffb4d2','#ffebe9','#9d78c9','#352553','#537ef6'],
    Griseo:     ['#3e385d','#7e97ce','#b9dcfc','#effaff','#a173d4','#fff6f1','#48689e'],
    Mobius:     ['#3a3441','#88a267','#cce89c','#f7ffd1','#42b9af','#292336','#ace44e'],
    Pardofelis: ['#573644','#a27468','#d6af99','#ffe1bd','#40c7e5','#2e2538','#c8a67d'],
  };

  function friend({name, x, y}, t, selected, still = false) {
    const [edge,shade,hair,light,eyes,coat,trim] = colors[name];
    const top = y < 130;
    const art = top ? window.guestArtTop : window.guestArtBottom;
    const size = name === 'Griseo' ? 1.35 : 1.5;
    const ground = Math.round(18*size);
    const bob = still ? 0 : Math.round(Math.sin(t*.003 + x) * (selected ? 1.8 : .65));
    const blink = name === 'Su' || (!still && (t + 57*x) % 3650 < 110);
    // (x,y) is the eye line, also used by pointer and keyboard selection.
    const pixels = window.pixelScene.pixelBrush(g, size, 13);
    const api = {pixels,ink:'#342439',gold,pearl:sun,white,skin,edge,shade,hair,light,eyes,coat,trim};
    g.save();
    g.translate(x,y);
    if (x > 200) g.scale(-1,1);
    oval('#2b153a55',1,ground,16,3);
    oval('#25132980',1,ground,10,2);
    if (selected) {
      shine(0,0,9);
      star(-18,-8+bob);
      star(18,7-bob);
      if (top) {
        const above = (name === 'Vill-V' ? -41 : -31) + bob;
        oval(ink,0,above,8,6);
        oval(sun,0,above,7,5);
        line(sun,-2,above+4,0,above+7,2);
        for (const j of [-3,0,3]) rect(ink,j-1,above-1,2,2);
      } else {
        oval(sun,0,ground+3,13,2);
        oval('#c87761',0,ground+3,10,1);
      }
    }
    art(name,'back',api);
    art(name,'body',api);
    g.translate(0,bob);
    pixels(edge, [[11,1,10],[8,2,16,2],[6,4,20,3],[5,7,22,9],[6,16,20,2],[9,18,15],[12,19,10],[15,20,4]]);
    pixels(shade, [[9,3,14,3],[7,5,18,4],[6,8,20,8],[7,16,18],[10,17,14],[13,18,8]]);
    pixels(hair, [[11,2,10],[9,3,14,2],[7,5,18,3],[6,8,20,5],[7,12,3,4],[23,12,2,4]]);
    pixels(light, [[10,5,4],[14,4,2],[17,4,3],[20,5,2],[7,8,1,2]]);
    window.pixelScene.chibiFace(pixels,{skin,edge,eyes,eyeLight:'#ffffffa0',pupil:edge},blink);
    if (!blink) pixels(white,[[12,12,1],[19,12,1]]);
    art(name,'head',api);
    g.restore();
  }

  // Album and wedding share the very same sprite, including its orientation.
  window.drawGuest = (ctx, name) => {
    const person = guests.find(p => p.name === name);
    const last = g;
    g = ctx;
    g.save();
    g.translate(24-person.x,36-person.y);
    friend(person,1250,false,true);
    g.restore();
    g = last;
  };

  function weddingDress(ellie, ivory) {
    const edge = ellie ? '#673653' : '#382036';
    const satin = ellie ? '#fff9f5' : '#532a45';
    const silk = ellie ? '#eadffc' : '#9c304d';
    const fold = ellie ? '#b696df' : '#6c203d';
    const hem = ellie ? '#fff5d4' : '#f8bb6e';
    const gem = ellie ? '#67d9e4' : '#ec547e';
    return {
      veil(p) {
        // Sheer tulle edged with pearls, behind the long locks.
        p(edge, [[5,6,4,5],[4,9,4,8],[3,15,4,7],[2,19,4,6],[1,23,4,5],[0,26,6,3],[2,29,7,1]]);
        p(ellie ? '#d6c6ec' : '#e2a395', [[6,7,3,5],[5,9,4,8],[4,15,4,7],[3,19,4,6],[2,23,4,5],[1,26,5,3]]);
        p(white, [[5,10,1,5],[4,16,1,3],[3,20,1,3],[2,24,1,2],[1,27,1],[3,28,2]]);
      },
      gown(p) {
        // Both trains share the same chibi silhouette. The brooch, folds and trim differ.
        p(edge, [[10,19,13,5],[9,20,16,4],[8,23,17,3],[6,25,20,2],[4,27,23,2],[2,29,26,2],[5,31,20]]);
        p(fold, [[10,21,14,4],[9,24,15,2],[7,26,18,2],[5,28,21,2],[3,29,24,1],[6,30,19]]);
        p(satin, [[11,20,11,4],[12,24,10,2],[10,26,13,2],[8,28,16,2],[7,29,18]]);
        p(silk, [[12,25,3],[11,26,3,2],[9,28,4,2],[19,25,2],[20,26,2,2],[21,28,3,2],[15,27,2,2]]);
        p(hem, [[5,29,2],[8,29,2],[12,29,2],[16,29,2],[20,29,2],[24,29,2],[6,30,19]]);
        p(edge, [[12,23,10],[10,21,2,3],[9,23,2,2],[21,20,2,2],[22,22,3,2]]);
        p(gold, [[13,20,8],[12,23,10],[13,24,1],[20,24,1]]);
        if (ellie) {
          p('#7654b3', [[9,19,3,2],[11,20,3,2],[13,21,2,2],[17,21,3],[19,20,3],[11,25,1,2]]);
          p('#ab8ceb', [[10,19,2],[12,20,2],[14,21,1],[18,21,1],[20,20,1],[10,27,1],[8,28,1]]);
          p('#fffafd', [[10,22,2],[9,23,2,2],[11,25,1],[15,25,2],[17,26,2],[18,27,1]]);
        } else {
          p('#c34360', [[10,20,3],[11,21,2,3],[14,21,2],[18,21,2],[12,25,2],[11,26,1],[10,27,1]]);
          p(gold, [[9,20,3],[11,21,2],[13,22,2],[19,22,2],[21,21,2],[10,24,2],[11,25,2],[10,26,1],[9,27,1],[8,28,1]]);
          p('#f9d697', [[16,25,1],[17,26,1],[16,27,1]]);
        }
        p(gold, [[15,20,4,3]]);
        p(gem, [[16,21,2]]);
        p(sun, [[15,20,1],[17,22,1],[15,23,4]]);
        // Outer glove and the wrist supporting the shared bouquet.
        p(satin, [[10,23,2,2],[22,21,2],[23,22,2]]);
        p(white, [[11,24,2],[12,25,2],[23,23,3],[24,24,2]]);
        p(gold, [[11,25,1],[13,24,1],[22,23,1],[24,22,1]]);
        p(skin, [[13,25,2],[25,23,2,2],[26,23,2]]);
      },
      pin(p) {
        if (ellie) {
          // Griseo pins the flower from the first photo beside the violet feather.
          p('#537a63', [[3,5,2,2],[4,7,3],[6,6,2,2]]);
          p(ivory ? '#b87171' : '#a63362', [[4,3,3,5],[3,4,5,3]]);
          p(ivory ? '#fff4d7' : '#ff8bb1', [[5,3,1,4],[4,4,3,3],[3,5,5]]);
          p(white, [[4,4,2],[6,5,1]]);
          p(sun, [[5,5,1]]);
        } else {
          // A gold laurel set above Eden's treble-shaped hairpin.
          p(gold, [[7,5,1],[8,4,2],[10,3,2],[11,2,1],[12,3,2],[14,2,1]]);
          p(sun, [[8,4,1],[11,2,1],[13,3,1]]);
        }
      },
    };
  }

  function bride(ellie, t, kiss, ivory, { portrait = false, still = portrait } = {}) {
    const bob = still ? 0 : Math.round(Math.sin(t/520+(ellie || kiss ? 0 : 1))*.7);
    const dx = kiss ? 22 : 29;
    g.save();
    if (!portrait) {
      // Limit the inner fringe to its own half of the portrait during the kiss.
      g.beginPath();
      g.rect(ellie ? 0 : 200,0,200,225);
      g.clip();
    }
    window.pixelScene.character(g, portrait ? 24 : 200 + (ellie ? -dx : dx),
      portrait ? 45 : 168, ellie ? 'elysia' : 'eden', ellie ? 1 : -1, portrait ? 1.45 : 2.4,
      { lean: kiss ? 3 : 0, rise: bob, blink: kiss || (!still && (t + (ellie ? 800 : 0)) % 3600 < 110),
        costume: weddingDress(ellie, ivory) });
    g.restore();
  }

  window.drawWeddingPortrait = (canvas, name, flowers) => {
    const person = guests.find(p => p.name === name);
    const size = 48;
    if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
    const previous = g;
    g = canvas.getContext('2d');
    g.save();
    try {
      rect('#51314f',0,0,size,size);
      oval('#774465',size/2,size/2+3,size/2-1);
      star(4,6);
      star(size-5,size-9);
      if (person) {
        // Headroom for the tallest hats, ears and crown tips.
        const height = { Kevin: 23, Kosma: 26, 'Vill-V': 33, Sakura: 34, Mobius: 30, Pardofelis: 27 }[name] ?? 21;
        g.translate(24-person.x,height-person.y);
        friend(person,1250,false,true);
      } else {
        bride(name === 'Elysia',0,false,flowers === 1,{ portrait: true });
      }
    } finally {
      g.restore();
      g = previous;
    }
  };

  function couple(t, kiss, ivory, still) {
    oval('#61294385',200,171,61,5);
    bride(true,t,kiss,ivory,{ still });
    bride(false,t,kiss,ivory,{ still });
    // Place the rose at wrist height, below both chins.
    g.save();
    g.translate(0,11);
    for (const side of [-1,1]) {
      line('#7a3457',199,151,199 + side * 6,163,3);
      line('#ffacc0',199,151,199 + side * 6,162,2);
      line('#506044',199 + side * 2,155,199 - side * 6,137,2);
      oval('#436155',200 + side * 8,142,5,3);
      oval('#8ca56a',200 + side * 8,140,4,2);
    }
    rose(194,142,ivory);
    rose(206,142,ivory);
    rose(200,138,!ivory);
    rose(200,144,ivory);
    // Pearl loops and a larger garden rose at the point where their hands meet.
    bloom(200,141,ivory);
    bits('#fff8ed',[[190,138,2],[195,134,2],[209,139,2],[204,134,2],[191,145],[210,144]]);
    star(198,149);
    g.restore();
    if (kiss) {
      const y = 81 + Math.round(Math.sin(t / 360) * 2);
      shine(200,y,4);
      for (const sign of [-1,1]) {
        oval('#823554',200 + sign * 3,y,4);
        oval('#ff7694',200 + sign * 3,y,3);
      }
      for (let w = 6; w > 0; w--) {
        rect('#823554',200-w,y+8-w,2*w+1);
        rect('#ff7694',201-w,y+8-w,2*w-1);
      }
      bits(white,[[196,y-2,2],[195,y-1]]);
    }
  }

  function garland(ivory) {
    for (const edge of [-1,1]) {
      g.save();
      if (edge === 1) { g.translate(399, 0); g.scale(-1,1); }
      for (let i = 0; i < 20; i++) {
        const x = i * 6;
        const y = 212 + Math.floor(5 * Math.sin(i*3) + x * .12);
        line('#7f9d67', x, y, x - 7, y - 9, 3);
        line('#a6b679', x, y, x + 3, y - 7, 2);
        if (i % 2) rose(x + 2, y - 6, !ivory);
        rose(x - 3, y - 2, i % 3 === 0 ? !ivory : ivory);
        rose(x, y + 5, i % 3 === 0 ? ivory : !ivory);
        rect(sun, x + 2, y, 2, 2);
        rect(white, x + 3, y + 12, 2, 2);
        if (i < 9) rose(x - 2, y + 11, ivory);
      }
      g.restore();
    }
  }

  // Thin trails and ballistic sparks stay behind the party, in the open sky.
  function firework(x, y, phase, radius, color) {
    if (phase > .8) return;
    if (phase < .16) {
      const v = y + 36 * (1 - phase / .16) ** 2;
      rect('#ffba8590', x, v, 1, 6);
      rect(sun, x, v, 1, 2);
      return;
    }
    const age = (phase - .16) / .64;
    const r = radius * (1 - Math.exp(-4 * age));
    for (let p = 0; p < 24; p++) {
      const a = p * Math.PI / 12 + x;
      const length = r * (p % 2 ? .67 : 1);
      const dx = Math.cos(a) * length, dy = Math.sin(a) * length;
      if (age > .62 + .36 * ((p * 13) % 23) / 23) continue;
      const fall = age * age * 12;
      rect(color, x + dx, y + dy + fall);
      if (age < .55) rect(sun, x + dx * .87, y + dy * .87 + fall * .8);
      if (p % 3 === 0 && age < .76) rect(white, x + dx + 1, y + dy + fall);
    }
    if (age < .15) star(x,y);
  }

  function lights(t, party, still) {
    if (party) {
      for (const [x,y,offset,size,hue] of [[89,24,0,21,'#ffafcc'],[315,23,2540,20,'#ffd78a'],[57,46,1340,10,'#a7d9ff'],[347,43,3800,11,'#ffd1ee']]) {
        firework(x,y,still ? (size>15 ? .43 : .93) : ((t+offset)%5400)/5400,size,hue);
      }
    }
    for (let i=0; i<16; i++) {
      const u=26+(i%8)*17, x=i<8 ? u : 398-u;
      const y=24+Math.round(32*Math.sin(u/160*Math.PI));
      const pulse = Math.sin(t*.0026+i*.87);
      if (pulse > .25) {
        oval('#ffbf671e',x,y,5+Math.round(3*pulse));
        if (pulse>.95) star(x,y);
      }
    }
    // A pair of fresh silk streamers held at the flower knots.
    for (const side of [-1,1]) {
      for (let i=0;i<32;i++) {
        const a=i/32;
        const x=200+side*(67+Math.round(a*(5*Math.sin(i*.21-t*.003)+5)));
        rect('#c26a80',x-2,100+i,4);
        rect('#ffbbbc',x-1,100+i,2);
        rect('#fff4de',x,100+i);
      }
      rose(200+side*67,100,false);
      for (const offset of [34,45]) {
        const x=200+side*offset;
        const y=offset===34 ? 37 : 46;
        const length=offset===34 ? 19 : 14;
        const swing=still?0:Math.sin(t*.0019+offset)*1.8;
        const tip=x+Math.round(swing);
        line('#f9db9c',x,y,tip,y+length);
        oval('#ffce7d4d',tip,y+length,5);
        bits(gold,[[tip-1,y+length-2,3,5],[tip-2,y+length,5],[tip,y+length+3,1,3]]);
        rect(sun,tip,y+length-2,1,4);
      }
    }
    const angle=t*.00165;
    star(194+Math.round(Math.cos(angle)*9),54+Math.round(Math.sin(angle)*9));
    if (party) star(206-Math.round(Math.cos(angle)*9),54-Math.round(Math.sin(angle)*9));
  }

  // Trace two halves of a heart from the diamond, then let the sparks drift away.
  function vows(time, kiss) {
    const cycle=(time%3350)/3350;
    for (const side of [-1,1]) {
      for (let i=0; i<42; i++) {
        const phase=i/41;
        const age=cycle-phase*.54;
        if (age<0 || age>.39) continue;
        const a=phase*Math.PI;
        const x=200+side*26*Math.pow(Math.sin(a),3);
        const y=52-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*1.26;
        const fade=age/.39;
        const tone=kiss ? '#ff9ebe' : '#ffe287';
        if (age<.015) star(x,y);
        else if (fade<.45 || i%2===0) rect(fade>.72 ? tone+'80' : tone,x+side*fade*2,y-5*fade*fade,age<.1?2:1);
      }
    }
  }

  function confetti(time, party, loop) {
    for (let i=0;i<65;i++) {
      // In the GIF each petal falls once over two firework cycles, leaving at the bottom.
      const phase=loop ? time/10800 : 0;
      const age=(i*.618+(loop ? phase : time*(.000065+(i%5)*.000009)))%1;
      const a=i*2.4+(loop ? phase*8*Math.PI : time*.0022);
      const x=Math.round((i*127+age*33+Math.sin(a)*9)%420)-10;
      const y=Math.round(239*age-8+Math.sin(loop ? i*1.7+phase*6*Math.PI : a*.71)*3);
      // Keep faces and accessories clear. Drift behind the entire group.
      const flip = Math.cos(loop ? i*4.32+phase*14*Math.PI : a*1.8);
      const w = Math.abs(flip)>.55 ? 3 : 1;
      const warm = party && i%4===0;
      rect(warm ? '#ffd085' : flip>0 ? '#ff91b4' : '#ffc5d7',x,y,w);
      rect(warm ? sun : white,x+(flip>0 ? 1 : -1),y+1,Math.min(2,w));
      if (warm && flip>.96) star(x,y);
    }
  }

  // Keep the static trellis off the animation path. Only one backdrop is needed at a time.
  let backdrop, lastKey;
  window.paintWedding = (ctx, time = 0, { party = false, flowers = 0, guest = null, kiss = false, ring = false, still = false, loop = false } = {}) => {
    if (still) time = 0;
    const ivory = flowers === 1;
    const key = Number(party) * 2 + Number(ivory);
    if (lastKey !== key) {
      backdrop ??= document.createElement('canvas');
      backdrop.width = 400;
      backdrop.height = 225;
      g = backdrop.getContext('2d');
      landscape(party, ivory);
      garland(ivory);
      lastKey = key;
    }
    g = ctx;
    g.save();
    g.drawImage(backdrop,0,0);
    lights(time,party,still);
    confetti(time,party,loop);
    if ((ring || kiss) && !still) vows(time,kiss);
    for (const person of guests) friend(person,time,guest === person.name,still);
    couple(time,kiss,ivory,still);
    if (ring) {
      for (const x of [184,215]) {
        shine(x,157,2);
        if (still || Math.sin(time*.004+x)>.25) star(x,157);
      }
    }
    // A few gold flecks follow the carpet instead of crossing the faces.
    for (let i=0;i<16;i++) {
      const x=144+(i*29)%111, y=200-(i*17+time*.009)%22;
      if (Math.sin(time*.003+i)>.68) rect(sun,x,y,2);
    }
    g.restore();
  };
})();
