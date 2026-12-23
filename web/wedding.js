// Hẹn Em Dưới Vòm Hoa • A portrait on the wooden pier, 400 × 225.
(() => {
  // Face positions in keyboard navigation order.
  const guests = [
    ['Aponia', 23, 96], ['Su', 65, 90], ['Kevin', 104, 86],
    ['Kalpas', 296, 86], ['Kosma', 336, 90], ['Vill-V', 376, 96],
    ['Hua', 23, 157], ['Sakura', 66, 155], ['Griseo', 109, 154],
    ['Mobius', 300, 154], ['Pardofelis', 356, 157],
  ].map(([name, x, y]) => ({ name, x, y }));
  window.weddingGuests = guests;

  let g;
  const ink = '#452d4a', gold = '#efbb72', sun = '#fff3c5', white = '#fffaf0';
  const skin = '#ffdfcf', blush = '#ef9296';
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

  // Hair shadow, base & sheen, iris, formal wear, trim.
  const colors = {
    Aponia:     ['#967873','#d5bdb1','#f5e8dc','#386e9e','#eee7e1','#4384ab'],
    Su:         ['#464749','#888b85','#c1c4ba','#4caaa1','#252429','#159c97'],
    Kevin:      ['#858da4','#e7e7ed','#ffffff','#598eb3','#252431','#009ac5'],
    Kalpas:     ['#796c72','#d0c7c7','#f6f2f1','#ed933c','#27252b','#e4bc79'],
    Kosma:      ['#202a2a','#405149','#73846b','#e77d4c','#39473f','#a6acaa'],
    'Vill-V':   ['#918273','#e0d9c6','#fff8e5','#e580b7','#3d3030','#c69b64'],
    Hua:        ['#41405c','#777b99','#b4bbdc','#24bddc','#333d61','#939abb'],
    Sakura:     ['#bc497b','#ffc5d5','#fff0ee','#9976b8','#2c2045','#527be3'],
    Griseo:     ['#708abc','#c1defb','#eefaff','#9355b8','#eff4ff','#456397'],
    Mobius:     ['#879964','#d8e6ac','#fbffda','#418d90','#222531','#aeec56'],
    Pardofelis: ['#84685d','#ccad9d','#f4d8c3','#28c7e5','#24232a','#bba598'],
  };
  function tuft(x, y, dx, h, width, dark, light) {
    for (let j = 0; j < h; j++) {
      const w = Math.ceil((1 - j / h) * width);
      const left = x + Math.round(dx * j / h) - Math.floor(w / 2);
      rect(dark, left, y + j, w);
      if (w > 1) rect(light, left, y + j, w - 1);
    }
  }

  function guestOutfit(name, coat, trim, clap) {
    const suit = ['Kevin', 'Su', 'Kosma', 'Kalpas', 'Hua'].includes(name);
    const feet = name === 'Griseo' ? 24 : 28;
    for (const sign of [-1, 1]) {
      const x = sign * 4;
      rect(ink, x - 2, 17, 5, feet - 16);
      rect(suit ? coat : skin, x - 1, 19, 3, feet - 20);
      rect(ink, x - 2, feet, 6, 2);
      rect(trim, x - 1, feet, 3);
    }
    oval(ink, 0, 15, 9, 7);
    oval(coat, 0, 15, 8, 6);
    for (let y = 12; y < feet - 4; y++) {
      const w = 6 + (suit ? 1 : Math.max(0, (y - 14) >> 1));
      rect(ink, -w - 1, y, w * 2 + 3);
      rect(y === feet - 5 ? trim : coat, -w, y, w * 2 + 1);
      if (y > 17) rect('#5f376854', -w, y, 3);
    }
    if (!suit) rect(ink, -10, feet - 4, 21);
    rect(trim, -7, 17, 15, 2);
    rect(gold, -1, 17, 3, 2);
    line(white, -5, 10, -1, 14, 2);
    line(white, 4, 10, 0, 14, 2);
    bits(trim, [[-4, 11, 3, 3], [2, 11, 3, 3]]);
    rect(gold, -1, 12, 3, 3);
    rect(sun, 0, 13);
    for (const sign of [-1, 1]) {
      const x = sign * clap, y = 12 + clap;
      line(ink, sign * 8 - 2, 11, x - 2, y - 1, 5);
      line(coat, sign * 8 - 1, 12, x - 1, y, 3);
      oval(ink, x, y, 2, 3);
      oval(skin, x, y, 1, 2);
      rect(trim, x - 1, y + 2, 3);
    }
  }

  function friend({ name, x, y }, t, selected, still = false) {
    const [dark, hair, light, eyes, coat, trim] = colors[name];
    const wave = still ? 0 : Math.sin(t * .003 + x);
    const bob = still ? 0 : Math.round(wave * (selected ? 1.8 : .65));
    const artist = ['Kevin','Aponia','Vill-V','Kalpas'].includes(name)
      ? window.guestArtTop : window.guestArtBottom;
    const blink = name === 'Su' || (!still && (t + 57*x) % 3650 < 110);
    const api = { rect, oval, bits, line, tuft, star, rose, ink, gold, sun, skin, blush,
      white, dark, hair, light, eyes, coat, trim, wave, t, bob, selected, blink };
    g.save();
    g.translate(x,y);
    if (x > 200) g.scale(-1,1);
    const ground = name === 'Griseo' ? 26 : 30;
    oval('#2b153a55',1,ground,16,3);
    oval('#25132980',1,ground,10,2);
    if (selected) {
      shine(0,0,9);
      star(-16,-8+bob);
      star(16,7-bob);
      if (y < 130) {
        const top = (name === 'Vill-V' ? -42 : -29) + bob;
        oval(ink,0,top,8,6);
        oval(sun,0,top,7,5);
        line(sun,-2,top+4,0,top+7,2);
        for (const j of [-3,0,3]) rect(ink,j-1,top-1,2,2);
      } else {
        // The front row has no room for a speech bubble between the two rows.
        oval(sun,0,32,13,2);
        oval('#c87761',0,32,10,1);
      }
    }
    artist(name,'back',api);
    guestOutfit(name,coat,trim,name === 'Griseo' || name === 'Kalpas' ? 5 : 2+Math.round(wave));
    artist(name,'body',api);
    g.translate(0,bob);
    oval(ink,0,-2,14,13);
    oval(dark,0,-2,13,12);
    oval(hair,0,-4,13,10);
    if (name === 'Kevin' || name === 'Kalpas') {
      for (const side of [-1,1]) {
        tuft(11*side,-9,6*side,6,7,dark,hair);
        tuft(10*side,-1,5*side,8,7,dark,hair);
      }
      line(dark,-7,-10,-10,-17,3);
      line(light,-6,-11,-9,-16,2);
    }
    oval(ink,1,2,11,9);
    oval('#ffe5d9',1,2,10,8);
    const solemn = ['Kevin','Kosma','Sakura','Hua','Aponia'].includes(name);
    for (const eye of [-4,6]) {
      const lash = eye < 0 ? -3 : 2;
      if (blink) {
        rect('#463347',eye-2,1,5);
        rect(eyes,eye-1,2,3);
      } else {
        rect('#fff9f3',eye-2,0,5,4);
        rect('#2f2336',eye-2,-1,5,2);
        rect('#2f2336',eye+lash,solemn ? -2 : -1,2);
        rect(dark,eye-1,0,3,4);
        rect(eyes,eye-1,1,3,3);
        rect('#382741',eye,0,1,3);
        rect(white,eye-1,0);
        rect('#ffffff99',eye+1,3);
      }
      rect('#e89b99',eye+lash,5,2);
    }
    rect('#975665',0,7,3);

    artist(name,'head',api);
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

  function bride(ellie, t, kiss, ivory, { portrait = false, still = portrait } = {}) {
    const [rim, dark, hair, light, iris, trim] = ellie
      ? ['#743858','#ce6998','#f8bddb','#fff0fa','#94d3e7','#8054bb']
      : ['#351e30','#5e2d41','#8a475b','#b76b80','#ffd879','#a62f4d'];
    const silk = ellie ? '#f1eaff' : '#47303c';
    const shade = ellie ? '#b9a1dc' : '#852d47';
    const breath = kiss ? t / 680 : ellie ? t / 510 : t / 630 + .8;
    const bob = still ? 0 : Math.round(Math.sin(breath) * .62);
    const lean = kiss ? 3 : 0;
    g.save();
    if (portrait) {
      g.translate(18,18);
      if (!ellie) g.scale(-1,1);
    } else {
      // The two faces meet at x=200. Don't let a fringe paint over the other face.
      if (kiss) {
        g.beginPath();
        g.rect(ellie ? 0 : 200,0,200,225);
        g.clip();
      }
      g.translate(ellie ? 174 : 226,110);
      g.scale(ellie ? 2 : -2,2);
    }

    // A gentle trailing edge on the tulle, fixed at the comb.
    for (let j=0;j<=35;j++) {
      const swing=still ? 0 : Math.round(Math.sin(t*.002-j*.11+(ellie ? 0 : 1))*j/23);
      const edge=-12-Math.floor(j*j/132)+swing+lean;
      rect('#fff7ebb0',edge,-6+j,6);
      rect(silk,edge,-6+j);
      if (j%4===0) rect(white,edge-1,-6+j,2);
    }
    // Embroidered edges of the veils follow the shoulders, not the head bob.
    for (let y = -9; y < 30; y++) {
      const x = -11 - Math.floor((y + 9) / 6) + lean;
      rect('#704059',x-1,y,3);
      rect('#fff5f3dc',x,y,9);
      rect(white,x,y);
      if (y % 3 === 0) rect(white,x+2,y);
      if (y > 12) rect(shade,x+4,y);
    }
    oval(rim,-3+lean,8,11,17);
    oval(dark,-3+lean,8,10,16);
    oval(hair,-10+lean,5,3,15);
    line(light,-12+lean,5,-11+lean,12);
    if (ellie) {
      // A long pink ponytail falling behind the violet train.
      for (let j=0; j<21; j++) {
        const x=lean-11-Math.round(j*.24+Math.sin(j*.37));
        const w=Math.min(4,Math.ceil((21-j)/2));
        rect(rim,x-w,j+5,2*w+1);
        rect(dark,x-w+1,j+5,2*w-1);
        if (w>1) rect(hair,x-w+1,j+5,w);
        if (j>5 && j<12) rect(light,x-2,j+5);
      }
      bits(trim,[[-14,8,6,3],[-11,10,2,3]]);
      rect(gold,-12,9,2,2);
    } else {
      for (let i=0; i<15; i++) {
        const x = -12+lean - Math.round(Math.sin(i/4)*2);
        rect(rim,x-1,9+i,5);
        rect(i<11 ? hair : dark,x,9+i,3);
        if (i<8) rect(light,x+1,9+i);
      }
    }

    // White and violet petals for Ellie, wine-lined black satin for Eden.
    for (let y=10; y<=30; y++) {
      const flare = Math.max(0,y-16);
      const left = -6 - Math.floor(flare*flare/19);
      const right = Math.min(12,6+Math.floor(flare/2));
      rect(ink,left-1,y,right-left+3);
      rect(silk,left,y,right-left+1);
      if (y < 18) continue;
      rect(ellie ? white : '#ae4058',left,y,2);
      rect(shade,left+2,y,1+Math.floor(flare/6));
      rect(ellie ? white : '#362432',Math.round(left*.44),y,4);
      rect(ellie ? white : '#573844',2,y,4);
      rect(shade,right-2,y);
      if (!ellie) {
        rect('#f8d29f',left+1,y);
        rect('#bc4a5c',7+Math.floor(flare/6),y);
      }
    }
    for (let x=-14; x<=10; x+=4) {
      oval(ink,x,30,2,2);
      oval(ellie ? white : '#66233c',x,29,2,2);
      rect(ellie ? shade : gold,x-1,30,3);
      rect(sun,x,29);
    }
    if (ellie) {
      for (const s of [-1,1]) {
        for (let i=0; i<8; i++) {
          const y = 19+i, x = 2+Math.floor(i*i/11);
          rect(shade,s>0 ? x : -x-3,y,4);
          rect(white,s>0 ? x+1 : -x-2,y,2);
        }
      }
      for (const x of [-10,-6,-2,2,6,10]) {
        const y=26+Math.round(Math.abs(x)*.18);
        bits('#e7c5e4',[[x-1,y,3],[x,y-1,1,3]]);
        rect(white,x,y);
      }
    } else {
      line('#bb745b',-7,17,-12,24,2);
      line(gold,-7,17,-12,24);
      line(gold,-12,24,-10,27);
      for (let i=0; i<7; i++) rect('#d99769',-11+i*3,28-(i%2));
      bits(trim,[[-9,18,3,2],[-10,20,2,2],[-7,20,1,4]]);
    }

    // Two distinct dress trains: lilac wing petals and garnet satin edged in gold.
    for (let j=0;j<=12;j++) {
      const hem=-6-Math.floor(j*j/15);
      rect(ellie?'#8261ae':'#802043',hem,17+j,3);
      rect(ellie?'#b885e8':'#be4562',hem+1,17+j,2);
      rect(ellie?'#e2cbff':'#f3b879',hem+3,17+j);
      if (j%3===0) rect(white,hem+3,17+j);
      if (j>5) rect(ellie?'#e6cdff':'#e9af78',hem+5,17+j);
    }
    // Fitted bodices and a pair of hands reaching for the same bouquet.
    rect(skin,-4,9,10,4);
    line(white,-6,11,-1,14,2);
    line(white,5,11,1,14,2);
    for (const side of [-1,1]) {
      line(ink,side*7-2,12,side>0 ? 9 : 0,17,5);
      line(silk,side*7-1,13,side>0 ? 10 : 1,18,3);
      line(ellie ? white : '#c09a71',side*7-1,13,side>0 ? 10 : 1,18);
      oval(shade,side*7,13,2,2);
      oval(ellie ? white : '#382332',side*7,12,2,2);
      if (ellie) rect('#f4c4da',side*7-1,13,3);
    }
    line(gold,-5,11,0,14);
    line(gold,0,14,5,11);
    for (const s of [-1,1]) {
      oval(trim,s*2,14,2,1);
      rect(ellie ? '#c8a0ee' : '#dc7480',s*2,13,2);
    }
    rect(gold,-1,13,3,3);
    rect(ellie ? '#73c9df' : '#dc5080',0,14);
    for (const x of [5,11]) {
      rect(ink,x-3,17,5,4);
      rect(white,x-3,17,4,3);
      rect(gold,x-2,17,1,3);
      oval(ink,x,19,2,2);
      oval(skin,x,19,1,1);
      rect(sun,x,18);
    }

    if (ellie) {
      // The violet butterfly and pale blue stone on her left shoulder.
      bits('#493158',[[-10,10,3],[-9,11,4,3],[-7,13,6,3],[-6,16,3]]);
      bits('#8654c8',[[-9,10],[-9,11,2],[-8,12,3],[-7,13,5],[-6,14,5],[-6,15,2]]);
      bits('#ccadff',[[-8,11],[-7,12],[-4,13,2],[-5,15]]);
      rect(gold,-6,13,2,2);
      rect('#a9fcff',-5,13);
      bits('#423344',[[-9,14,3],[-8,15,4],[-7,16,4],[-6,17,3]]);
      bits('#9668de',[[-10,9,2,3],[-9,11,3],[-7,14,2],[-5,15,2,3],[-4,18,2,4],[-5,21,1,2]]);
      bits('#d9bbff',[[-9,10],[-7,12],[-5,16],[-4,19,1,2]]);
      line('#7757b7',-7,20,-13,28,2);
      line('#ded0fb',-7,21,-12,28);
      bits(gold,[[-2,21,4],[-1,22,2],[-3,24,3],[0,23,2]]);
    } else {
      // Black velvet collar, red bow and gold-set pink stone.
      rect('#3e2532',-4,11,9,2);
      for (const s of [-1,1]) {
        line(trim,0,14,s*4,15,2);
        line(gold,0,14,s*4,12);
        rect('#402237',s*3-1,13,3,2);
      }
      bits(sun,[[-1,12,3],[-2,13,1,2],[2,13,1,2],[-1,15,3]]);
      rect('#d6548f',-1,13,3,2);
      rect('#ffd2e5',0,13);
      for (const s of [-1,1]) {
        line('#301e2a',0,14,4*s,12,2);
        line(gold,0,14,4*s,12);
        line(gold,-1,21,6*s,19);
        line('#cd4860',0,21,8*s,28);
      }
      bits('#e4bc84',[[-1,13,3],[-2,14,1,2],[2,14,1,2],[-1,16,3],[-1,21,3],[0,22]]);
      rect('#eb74a2',-1,14,3,2);
      rect('#fff1cb',-1,14);
      bits('#fff7eb',[[-6,17,3],[-5,16,1,3],[-4,18,2],[-3,19]]);
    }
    g.translate(lean,bob);
    oval(rim,0,-2,12,13);
    oval(dark,0,-2,11,12);
    oval(hair,0,-4,11,10);
    oval(rim,2,2,9,9);
    oval('#ffeddf',2,2,8,8);
    bits('#f9cdbd',[[-6,2,2,4],[-5,6,2,2],[8,5,1,2]]);
    const blink = kiss || (!still && (ellie ? (t+1700)%3900<120 : (t+800)%4800<140));
    for (const x of kiss ? [2] : [-2,6]) {
      const corner = x < 0 ? -3 : 3;
      if (blink) {
        rect(rim,x-2,2,5);
        rect(rim,x-1,3,3);
      } else {
        rect('#fffdf5',x-2,1,5,4);
        bits('#42213a',[[x-2,0,5],[x+corner,-1],[x-1,1,3,3]]);
        rect(iris,x-1,3,3,2);
        rect(ellie ? '#425c92' : '#994e34',x,2,1,2);
        rect(ellie ? '#6c74a3' : '#b36b37',x+1,2);
        rect(ellie ? '#f2a8db' : '#fff3af',x,3);
        rect(white,x-1,1);
        rect(ellie ? '#bceeff' : sun,x+1,4);
      }
      rect('#f49c9d',x+(x<0 ? -2 : 0),5,3);
    }
    if (kiss) {
      rect('#ffeddf',7,3,3,4);
      rect('#ae5164',9,6);
    } else rect('#9e5167',1,7,3);

    // The parting and temple locks stay different even at thumbnail size.
    rect(hair,-8,-8,17,5);
    if (ellie) {
      tuft(-8,-8,1,16,7,dark,hair);
      tuft(-4,-9,2,8,8,dark,hair);
      tuft(2,-8,-1,8,9,dark,hair);
      tuft(8,-9,2,9,6,dark,hair);
      // Curved blunt fringe with a flyaway curl, as in the pink portrait.
      bits(dark,[[-5,-2,11,2],[-3,0,7]]);
      bits(hair,[[-5,-3,11,2],[-3,-1,7],[6,-4,2,2]]);
      bits('#ffd0e6',[[-4,-6,1,4],[0,-8,2,4],[4,-6,1,4]]);
      bits(rim,[[9,-11,2],[11,-10,3],[14,-12,1,2]]);
      bits(hair,[[10,-11,4],[13,-12]]);
      bits('#e398bb',[[-3,-6,1,4],[1,-4,1,3],[4,-7,1,5],[7,-4,1,3]]);
      bits('#fdd8eb',[[-8,-7,3],[-4,-8,3],[0,-7,2],[4,-8,2]]);
      tuft(-8,-1,3,8,5,dark,hair);
      bits('#ffdaed',[[-9,-1,1,4],[-8,3,1,2],[-6,5]]);
      bits(light,[[-6,-11,5],[-8,-10,4],[-4,-6,2],[5,-8,3],[-10,-2,1,5],[0,-10,2],[8,-7]]);
      bits(rim,[[-15,0,4],[-14,1,6],[-13,2,5],[-12,3,4],[-11,4,3]]);
      bits(skin,[[-14,1,4],[-13,2,4],[-11,3,3]]);
      rect(gold,-10,4,1,3);
      rect('#8bdedc',-10,6);
      // Purple feather, gilded wing and the pale blue gem.
      bits(rim,[[-13,-11,5,4],[-12,-13,5,3],[-10,-15,4,3],[-8,-17,2,3]]);
      bits(trim,[[-12,-11,3,3],[-11,-13,3,3],[-9,-14,2,2],[-7,-16,1,2]]);
      bits('#c095f3',[[-11,-11],[-10,-12],[-9,-13],[-8,-14],[-7,-15]]);
      bits(rim,[[-14,-11,2,5],[-13,-8,4,4],[-10,-9,4,2],[-8,-10,3]]);
      bits(gold,[[-13,-10,1,4],[-12,-7,2,3],[-11,-7,4],[-9,-8,3]]);
      rect('#76cdc9',-11,-9,2,2);
      bits(sun,[[-13,-10],[-11,-9],[-9,-7,2]]);
      bits(ivory ? white : '#ffd9ec',[[-14,-4,4,2],[-13,-5,2,4]]);
      rect(gold,-13,-4,2,2);
    } else {
      tuft(-7,-9,-1,15,8,dark,hair);
      tuft(-2,-10,4,12,9,dark,hair);
      tuft(6,-11,3,10,6,dark,hair);
      tuft(10,-6,-1,11,5,dark,hair);
      bits(light,[[-7,-10,3],[-3,-9,2],[-1,-6,2],[3,-10,3],[7,-8,2],[-9,-3,1,4]]);
      tuft(0,-9,2,13,6,dark,hair);
      bits(dark,[[-5,-10,1,4],[-4,-6,1,2],[0,-11,1,4],[1,-7,1,6],[6,-9,1,3],[7,-6,1,4]]);
      bits('#a3596e',[[-6,-8,2],[-3,-10,2],[3,-11,2],[4,-8,2],[8,-5,1,4]]);
      tuft(-8,-1,3,9,5,dark,hair);
      bits(light,[[-4,-8,3],[2,-7,3],[7,-6,2]]);
      bits(dark,[[-6,-2,1,4],[-5,2,1,2],[-4,4]]);
      // A ribbon, an S-shaped filigree clip and a drop earring.
      bits(rim,[[-15,-9,3,7],[-14,-7,5,5],[-16,-5,2,3],[-15,-2,2,3]]);
      bits(trim,[[-14,-8,2,4],[-15,-4,2,2]]);
      bits(gold,[[-14,-7,1,3],[-13,-6,1,3],[-12,-9,3],[-10,-8,3],[-8,-7,2,2],
        [-11,-5,4],[-12,-4,2,3],[-11,-2,4],[-8,-4,1,2],[-10,-4]]);
      bits(sun,[[-12,-10],[-11,-9,2],[-8,-7],[-10,-5,2],[-11,-3],[-9,-2]]);
      rect(gold,-9,4,1,3);
      bits(gold,[[-9,6],[-10,7],[-8,7],[-11,8],[-7,8],[-10,9],[-8,9],[-9,10]]);
      rect('#ea7083',-9,8);
      rect(sun,-10,7);
    }
    // Keep the hair silhouettes visible. Pearls follow the bridal combs.
    for (let i=0; i<7; i++) {
      const x=-8+i, y=-12-Math.floor(i*.45);
      rect(gold,x,y);
      if (i%2===1) rect(white,x,y-1);
    }
    if (ellie) {
      bits('#372339',[[-12,-11,3,3],[-10,-14,4,4],[-8,-16,3,2],[-6,-18,1,3]]);
      bits('#9656d1',[[-10,-12,2,2],[-9,-14,3,2],[-7,-16,2,2],[-6,-17]]);
      line(sun,-12,-8,-7,-12);
      bits(gold,[[-13,-10,1,4],[-12,-7,2,2],[-10,-8,2]]);
      rect('#8af4fb',-11,-10,2,2);
      rect(white,-10,-10);
    } else {
      bits('#332031',[[-15,-11,2,7],[-16,-10,2,4],[-17,-6,3,2],[-16,-3,3,4]]);
      bits('#caa373',[[-14,-11,1,4],[-13,-9,1,3],[-16,-5,3]]);
      bits(sun,[[-14,-10],[-13,-8],[-12,-8]]);
      bits('#59283f',[[-10,-6,2],[-11,-4,2],[-10,-3,2]]);
      rect(gold,-11,-5,4);
      rect(sun,-9,-5,2);
      rect('#eabe80',-8,-4,1,2);
      rect('#fde0af',-11,-2,3);
      rect('#d99c66',-10,-4);
    }
    g.restore();
  }

  // Render from the sprite itself. No network image, frame crop, blink or neighbour.
  window.drawWeddingPortrait = (canvas, name, flowers) => {
    const person = guests.find(p => p.name === name);
    const size = person ? 48 : 36;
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
        const height = { 'Vill-V': 34, Sakura: 31, Mobius: 30, Pardofelis: 28 }[name] ?? 25;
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
    oval('#61294385',200,175,57,5);
    bride(true,t,kiss,ivory,{ still });
    bride(false,t,kiss,ivory,{ still });
    // A bouquet in both pairs of hands, tied with a ribbon.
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
    if (kiss) {
      const y = 73 + Math.round(Math.sin(t / 360) * 2);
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
        shine(x,148,2);
        if (still || Math.sin(time*.004+x)>.25) star(x,148);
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
