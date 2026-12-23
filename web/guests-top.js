// Coordinates are relative to each guest's face. The right bank is mirrored.
window.guestArtTop = function (name, layer, api) {
  const { rect, oval, bits, line, tuft, ink, gold, sun, white,
    dark, hair, light, coat, trim, wave, skin } = api;
  const charcoal = '#262435', pewter = '#706372', brass = '#c7a476';
  // Small hand-pixelled motifs; dots let the animated layers show through.
  function motif(x, y, palette, rows) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = palette[row[i]];
        if (c) rect(c, x+i, y+j);
      }
    });
  }

  if (name === 'Kevin') {
    if (layer === 'back') {
      // High, angular mantle. White points of hair behind the ears.
      for (const s of [-1, 1]) {
        line(ink, 10*s-2, 6, 6*s-2, 17, 5);
        line(charcoal, 10*s-1, 7, 6*s-1, 17, 3);
        tuft(10*s, 1, 4*s, 9, 7, dark, hair);
        // Divided, silver-edged coat tails flare out behind the legs.
        for (let j = 0; j < 10; j++) {
          const end = 9 + Math.round(j*.64);
          const start = 5 + Math.round(j*.68);
          for (let i = start; i <= end; i++) rect(charcoal,s*i,19+j);
          rect('#454255',s*(start+1),19+j);
          rect(j < 3 ? brass : '#e0e1ec',s*end,19+j);
          rect(ink,s*(end+1),19+j);
        }
      }
    } else if (layer === 'body') {
      rect(coat,-7,11,15,9);
      rect('#e1e0ed',-4,10,9,12);
      rect(white,-1,11,6,10);
      rect(charcoal,0,10,2,5);
      for (const s of [-1,1]) {
        line(charcoal, 10*s-1, 9, 3*s-1, 17, 3);
        line(brass, 10*s, 11, 4*s, 18);
        line(sun, 8*s, 13, 6*s, 15);
        line(charcoal, 0, 14, 5*s, 17);
      }
      for (const s of [-1,1]) {
        line(charcoal,10*s-2,10,7*s-2,17,5);
        line('#e1e0ed',10*s-1,11,7*s-1,17,3);
        line(trim,11*s,13,9*s,17);
        rect(brass,4*s-1,28,3);
      }
      tuft(1,14,1,5,9,charcoal,'#056b99');
      tuft(1,14,1,4,7,'#076895',trim);
      rect('#b0f5ff',-1,14,3);
      // White shoulder guard and gunmetal clasp.
      line(charcoal,7,14,10,6,3);
      line(white,8,14,11,6,2);
      oval(pewter,9,13,3);
      oval(charcoal,9,13,2);
      rect(white,8,12,2,2);
      rect(charcoal,-7,23,15);
      line(trim,-6,26,-3,24);
      // White field jacket, teal sleeve and bright diagonal belt.
      line('#121726',-12,8,-9,18,4);
      line('#fff8f8',-11,9,-8,17,3);
      line('#0a96bd',-12,11,-9,18,2);
      line('#dddde9',-7,22,-12,28,2);
      rect('#f2e8dd',-4,19,9,5);
      // Overlapping dark gauntlets.
      for (const s of [-1,1]) {
        line('#191829',s*7-2,19,-s*6-2,15,5);
        line('#484757',s*7-1,20,-s*6-1,16,3);
        line(pewter,s*7-1,20,-s*5-1,16);
        rect(charcoal,-s*6-1,17,3,2);
        rect('#b7b6c7',-s*4,17,2);
      }
      // The brooch remains visible between his folded arms and the high collar.
      for (const s of [-1,1]) {
        line(brass,8*s,11,4*s,14);
        line(sun,8*s,11,7*s,12);
        line('#536077',5*s,25,4*s,27);
        rect(gold,s*4-1,28,3);
      }
      motif(-3,11,{k:charcoal,w:white,c:'#9cffff',b:'#11c1d8',d:'#087697'},[
        'kkwwwkk', 'kccccbk', '.kcbbk.', '..kdk..', '...k...',
      ]);
      line(trim,-2,22,6,25,2);
      line('#6be6ee',-1,22,3,23);
      rect(brass,5,24,2,2);
      bits(white,[[-7,17,3],[-6,18,2],[6,20,2]]);
    } else if (layer === 'head') {
      // Layered, asymmetrical silver fringe and a single loose cowlick.
      const shade = '#b1bbd4';
      rect(hair,-9,-10,20,6);
      for (const s of [-1,1]) {
        line(dark,10*s,-7,11*s,4,3);
        tuft(s*12,-7,-s*3,14,6,dark,shade);
        tuft(s*12,-9,-s*3,13,5,shade,hair);
      }
      motif(-12,-13,{w:light,v:hair,b:shade,k:dark},[
        '........wwwwvvwvv........',
        '......wwwwwvvvwwwvv......',
        '....vwwwwvvvvbvwwwwvv....',
        '...vwwwvvbvvvbvvwwwvvv...',
        '..vvwvvvbvvwvvbvvvwvvvv..',
        '.vvwwvvbvvvwwvbvvvbvvvvv.',
        '.vwwvvbvvvwvwvvbvwvbvwwv.',
        'vvwvvbbvvwwvbvvbvwwvbvwvv',
        'vvvbbvvwwwvbbvvvbvvwbvvvv',
        'vvbvbbvvvvbkvvwvbvvvbbvvv',
        'vbvbkkvbvbkkbvwvvbvvkbbvv',
        'bvbk.kbbkk..bvwwvbvbk.kbv',
        'bbk..kk.....kbvwvvbk..kbk',
        'bk...........kbvvvbk...kb',
        'k.............kbvvk.....k',
        '...............kbvk......',
        '................kbk......',
        '.................k.......',
      ]);
      bits(light,[[-5,-14,6],[-3,-15,2],[-2,-16,3],[1,-15,2]]);
      bits(dark,[[-5,-15,2],[-4,-16,2],[-2,-17,3],[1,-16,2]]);
      tuft(4,-9,-1,13,5,dark,'#f6f5ff');
      bits('#bed1ef',[[5,-5,1,5],[4,-2,1,4],[3,1,1,2]]);
      bits('#54465f',[[-7,-2,3],[-4,-1,2],[6,-1,3],[8,-2,2]]);
      // Kevin's lower fringe covers the far eye. Keep a single cool blue highlight.
      tuft(5,-8,2,13,6,dark,'#f0eff5');
      bits('#c3c9dc',[[4,-6,1,5],[6,-2,1,4],[8,-1,1,3]]);
      bits('#ffffff',[[3,-8,2],[5,-7,2],[5,-4,1,3],[6,0]]);
      bits('#374459',[[-7,-1,5],[-6,0,2],[-3,0],[-6,3,3]]);
      rect('#b9e4fa',-4,2,2);
      bits('#00a9d2',[[3,25,2],[2,26,2],[1,27,2]]);
    }
    return;
  }

  if (name === 'Aponia') {
    const pearl = '#f3e9de', border = '#b6a5a3', lace = '#40333d';
    if (layer === 'back') {
      for (const s of [-1,1]) {
        // The white veil opens to two blue, butterfly-like trains.
        for (let j = 0; j <= 17; j++) {
          const width = Math.min(18,15 + Math.max(0,Math.floor((j-9)*.5)));
          const fold = Math.min(15,7 + Math.floor(j*.64));
          for (let i = 3; i <= width; i++) {
            const color = i === width ? ink : i >= fold && i+j < 30 ? pearl :
              i === fold-1 ? '#99d5ee' : i >= fold-4 ? '#4b8fc0' :
              i >= fold-7 ? '#364e78' : '#25273e';
            rect(color,i*s,11+j);
          }
          rect('#424264',s*(width-1),12+j);
        }
        line('#174368',s*10,20,s*17,27);
        line('#84bcd8',s*11,23,s*16,28);
        line('#6278a2',s*8,24,s*12,28);
        rect('#adf4ff',s*14,26);
        rect('#8ba8e2',s*10,27);
        line('#2e2942',s*6,29,s*17,29);
        oval(ink, s*11, 4, 7, 16);
        oval(border, s*11, 4, 6, 15);
        oval(pearl, s*11, 3, 5, 15);
        line(dark, s*9, 4, s*7, 18, 2);
        line(white, s*15, 0, s*14, 11);
      }
    } else if (layer === 'body') {
      rect(pearl,-7,11,15,12);
      rect(white,-4,14,9,9);
      rect(lace,-5,10,11,2);
      line(lace,0,12,6,21,2);
      line(brass,2,13,8,22);
      for (const s of [-1,1]) {
        line(lace,s*8-1,10,s*9-1,19,3);
        line(border,s*7,11,s*6,17);
        // Enamel butterfly at the throat.
        line('#5d617b',0,13,s*5,12,2);
        line('#777ca2',0,13,s*3,16,2);
        rect(s < 0 ? '#bfc7da' : '#83b9e4',s*3,13,2);
        rect('#c4d2e0',s*2,15,2);
      }
      rect(lace,0,12,1,5);
      rect(sun,0,12);
      // Blue butterfly train and dark, pointed central panel.
      for (const side of [-1,1]) {
        line('#1e425e',side*10,18,side*16,29,3);
        line('#398fbd',side*9,18,side*15,29,2);
        line('#a0e6f2',side*9,19,side*13,27);
      }
      // Hands folded above the black panel and its inlaid cross.
      for (const s of [-1,1]) {
        line(lace,9*s-2,14,s*9-2,18,5);
        line(lace,9*s-2,18,s*2-2,15,5);
        line(white,9*s-1,19,s*2-1,16,3);
        rect('#b67b75',s*2-1,16,3,3);
        rect(skin,s*2-1,16,3,2);
        line(border,7*s,20,9*s,23);
        line(white,6*s,21,8*s,23,2);
      }
      // Gloved cuffs and fingers meeting in prayer.
      motif(-4,14,{k:lace,v:'#dee1ee',b:'#cb8a85',s:'#ffe8d9',w:white},[
        '...bbb...', '..bsssb..', '.bsssbsb.', 'vbssbssbv',
        'wvbbbbbbv','wwvkkkvww',
      ]);
      for (const s of [-1,1]) {
        line(lace, s*5,23,s*7,27,2);
        line('#364e78',s*6,24,s*8,27);
        rect(white,4*s-1,28,3);
      }
      for (let i = 0; i <= 11; i++) {
        const half = 4-Math.floor(i*.36);
        rect(charcoal,-half,i+19,half*2+1);
        rect(lace,1-half,i+19,Math.max(1,half*2-1));
      }
      motif(-3,20,{g:brass,w:white,v:'#724e99',p:'#f595df'},[
        '...g...', '..g.g..', '.g.g.g.', 'gggwggg', '.g.g.g.',
        '...g...', '..gvg..', '..vpv..', '...g...',
      ]);
    } else if (layer === 'head') {
      // Off-centre hood over a dark lace cap, with a long sand-blond forelock.
      let prev = 0;
      for (let j = 0; j < 19; j++) {
        const half = Math.round(16*Math.sqrt(1-((18-j)/18.5)**2));
        const opening = Math.max(0,j-4);
        const left = 3 - opening, right = 3 + Math.floor(opening*.81);
        for (let i = -half; i <= half; i++) {
          if (j > 3 && i > left && i < right) continue;
          const edge = Math.abs(i) >= Math.min(prev, half) || j === 0;
          rect(edge ? ink : i === left || i === right ? border : pearl, i, j-18);
        }
        prev = half;
      }
      line(white,-13,-7,-8,-14,2);
      line(white,-7,-15,0,-17);
      line(border,5,-14,12,-7);
      for (let i = 0; i <= 5; i++) rect(lace,3-i,-14+i,1+i*2);
      bits('#9a8682',[[3,-12],[1,-10],[5,-10],[0,-9],[6,-9],[3,-9]]);
      rect(hair,-3,-8,12,5);
      // Sweeping champagne lock. Leave both lashes and the lips unobstructed.
      tuft(4,-8,-5,15,9,dark,hair);
      tuft(3,-8,-2,11,5,hair,'#ebd4bd');
      tuft(-4,-7,-5,6,5,dark,hair);
      tuft(11,-6,-2,18,5,dark,hair);
      tuft(-10,-2,2,18,4,dark,hair);
      bits('#ecd4c8',[[-6,-5,2],[-7,-4,2],[3,-8,2,2],[0,-6,2],[5,-7,2],[10,-3,1,4],[-10,0,1,6]]);
      bits('#51405a',[[-7,-1,4],[5,-1,4],[8,-2,2]]);
      // Aponia's sleepy eyes and a single fine lock down the bridge of the nose.
      for (const x of [-4,6]) {
        rect(skin,x-2,0,5);
        rect('#392b43',x-2,1,5);
        rect('#46749b',x-1,2,3);
        rect('#d4edff',x,2);
        rect('#ffe5d9',x-2,3,5);
      }
      bits('#947573',[[2,0,2],[1,1,2],[0,2,2],[-1,3,2],[-2,4,2],[-3,5]]);
      bits('#ead7c7',[[1,-5,2,5],[0,0,2],[0,1],[-1,2]]);
      for (const s of [-1,1]) {
        line(ink,16*s,0,16*s,13);
        line(pearl,14*s-1,0,14*s-1,12,3);
        line(border,12*s,0,11*s,11);
        line(white,14*s,0,14*s,8);
      }
      // A silver vine follows the edge of her veil, opposite the white lily.
      for (let y=-6;y<=10;y+=4) {
        const x = y<0 ? 14+Math.round(y*.5) : 14;
        line('#8b8286',x-1,y,x,y+2);
        line('#8b8286',x,y+2,x-1,y+4);
        rect(white,x+1,y+1);
      }
      motif(-20,3,{k:'#726679',w:'#ffffff',v:'#dce3fa',b:'#a7aec6',g:brass},[
        '....k......','...kwk.....','...kwwk..kk','kk.kvwkkkwk',
        'kwkkvwkwwvk','.kwwkgvwkk.','..kkwgvk...','..kwvkvwk..',
        '.kwvk.kvwk.','kwvk...kvk.','kkk.....kk.',
      ]);
    }
    return;
  }

  if (name === 'Vill-V') {
    const felt = '#362a35', satin = '#51404a', copper = '#b5885f';
    function gear(x,y,r) {
      for (const [a,b] of [[-1,0],[0,-1],[1,0],[0,1]]) {
        rect(brass,x+r*a-1,y+r*b-1,3,3);
      }
      oval(brass,x,y,r);
      oval(felt,x,y,r-1);
      rect(sun,x-r+1,y-r+1,2);
      rect(copper,x-1,y-1,3,3);
      rect(felt,x,y);
    }
    if (layer === 'back') {
      for (const s of [-1,1]) {
        line(felt,8*s-2,16,s*12-2,24,5);
        line('#6b4943',8*s-1,16,s*12-1,24,3);
        line(brass,9*s,19,12*s,26);
        tuft(11*s,-4,6*s,11,10,ink,dark);
        tuft(11*s,-6,6*s,11,9,dark,hair);
        line(ink,s*10-3,6,s*9-3,14,6);
      }
    } else if (layer === 'body') {
      rect(felt,-7,11,15,12);
      rect(satin,-8,11,17,5);
      rect('#fbe5d1',-6,13,13,3);
      for (const s of [-1,1]) {
        line(white,6*s-1,15,s-1,17,3);
        line(brass,6*s,14,s,16);
        line(copper,7*s,14,6*s,18);
        line(copper,5*s,20,6*s,23);
        // Twin curls resting on the cape.
        line(dark,10*s-2,6,8*s-2,11,5);
        line(dark,8*s-2,11,11*s-2,14,5);
        line(hair,10*s-1,6,8*s-1,11,3);
        line(hair,8*s-1,11,11*s-1,14,3);
        line(light,10*s,8,8*s,11);
        line(hair,11*s,16,9*s,18,2);
      }
      rect(felt,0,14,2,7);
      for (const side of [-1,1]) {
        line('#fff6e3',side*6,13,side*2,16,2);
        line(brass,side*6,12,side*3,14);
        line('#714e40',side*9,15,side*11,25,3);
        line('#dab07a',side*10,16,side*12,26);
      }
      // Crossed corset lacing, leather belts, boots and a hip-mounted gear.
      for (let y=15; y<19; y++) rect(copper,y%2,y);
      bits('#795243',[[-7,19,15,2],[-7,22,16,2]]);
      bits(gold,[[0,19,3],[0,20,1,2],[1,21,2],[-1,22,3],[1,23,1,2]]);
      for (const s of [-1,1]) {
        rect(felt,4*s-2,25,5,4);
        line(copper,4*s-1,25,4*s+1,28);
        line(copper,4*s+1,25,4*s-1,28);
      }
      gear(8,20,3);
      rect('#f88ac3',10,18,1,2);
    } else if (layer === 'head') {
      rect(hair,-9,-10,19,6);
      tuft(-11,-9,2,15,7,dark,hair);
      tuft(11,-10,-2,16,8,dark,hair);
      tuft(4,-9,4,9,10,dark,hair);
      tuft(-1,-10,2,15,8,dark,hair);
      tuft(-1,-8,2,9,5,hair,light);
      tuft(10,-6,6,6,7,dark,light);
      bits(light,[[6,-7,4,2],[9,-6,3,2],[-9,-7,3,2],[-5,-6,2,2]]);
      // Tapered striped top hat viewed at a slant, with two leather gear straps.
      for (let h=13; h>=0; h--) {
        const half = h > 11 ? 9 : 10;
        for (let i=-half; i<=half; i++) {
          const x = i + Math.round(h*.49);
          const y = -14 + Math.round(i*.4) - h;
          const color = Math.abs(i)===half ? felt : h === 13 ? brass :
            [10,9,4,3].includes(h) ? '#775146' : i%6 < 3 && i%6 > -3 ? satin : felt;
          rect(color,x,y,1,2);
        }
      }
      gear(5,-24,4);
      gear(0,-19,3);
      line(brass,3,-28,1,-33,2);
      rect(sun,1,-32,1,3);
      for (let x = -15; x <= 17; x++) {
        const y = -14 + Math.round(x*.42);
        const tip = Math.max(0,-x-11);
        rect(ink,x,y-2-tip,1,5+tip);
        rect(felt,x,y-1-tip,1,3+tip);
        rect(brass,x,y-2-tip);
        rect(sun,x,y+1);
      }
      line(felt,-9,-8,-3,-11,2);
      line(felt,-3,-11,5,-10,2);
      for (let j = 0; j < 6; j++) {
        const x = -10 - (j & 1), y = -7 + j*2;
        rect(dark,x,y,3,2);
        rect(light,x+1,y,2);
      }
      gear(-8,-11,3);
      // Brass links on the side braid, and the little diamond below her eye.
      for (let j=0;j<5;j++) {
        rect('#8f8174',-10-j%2,-6+j*2,2);
        rect('#f9e8c9',-9-j%2,-5+j*2);
      }
      bits(felt,[[7,4],[8,5],[6,5],[7,6]]);
      rect('#e5ba77',7,5);
      bits('#e98daf',[[5,2,2],[-5,2,2]]);
      rect(felt,7,5);
      rect(felt,9,4);
    }
    return;
  }

  if (name !== 'Kalpas') return;
  const mask = '#1c1821', plate = '#3f3742', steel = '#70606a';
  if (layer === 'back') {
    for (const s of [-1,1]) {
      line(ink,11*s-3,5,9*s-3,16,7);
      line(plate,11*s-2,6,9*s-2,16,5);
    }
    // Three trailing, articulated sections of gilded armour.
    for (let i = 0; i < 3; i++) {
      const x = -10 - i*3, y = 12 + i*5;
      line(mask,x,y,x-3,y+4,5);
      line(i ? '#ddb375' : steel,x+1,y+1,x-2,y+5,3);
      line(i ? sun : brass,x,y+1,x-3,y+5);
    }
  } else if (layer === 'body') {
    rect(plate,-7,10,15,13);
    for (const s of [-1,1]) {
      line(mask,s*11-2,7,s*6-2,16,5);
      line(steel,s*11-1,8,s*7-1,14,2);
      line(mask,s*7,17,s*4,22,2);
      line(brass,s*7,21,s*3,23);
      for (let j=0;j<3;j++) {
        line('#9e6e42',s*(5-j)-1,11+j*2,s*(3-j)-1,13+j*2,2);
        line('#efd19d',s*(5-j)-1,11+j*2,s*(3-j)-1,12+j*2);
      }
    }
    rect(mask,-1,12,2,9);
    rect('#d5c9b7',0,13,1,4);
    line(mask,7,14,0,21,2);
    line(steel,-7,23,7,22);
    bits(gold,[[0,21,2],[0,23,2],[2,22],[-1,22]]);
    // Bright vial on the belt, and white clawed gauntlet by the mask.
    rect(mask,5,20,5,9);
    rect('#efa14f',6,22,3,6);
    rect(sun,7,25,2,3);
    bits(plate,[[6,22],[7,23],[8,22]]);
    line(mask,9,16,14,10,5);
    line(skin,10,17,15,11,3);
    line(plate,13,12,14,7,5);
    line('#ada5aa',14,11,15,7,2);
    // Pale smoke climbing above the gilded spikes on the right shoulder.
    const flick = Math.round(wave * 2);
    for (let i=0;i<4;i++) {
      const rise=Math.floor((i*6 + (wave+1)*5)%24);
      rect(i%2?sun:'#ffae64',-17+Math.round(Math.cos(rise)*3),-4-rise,1,2);
    }
    for (let j=0; j<=26; j++) {
      const w = 1 + Math.round((26-j)*.28);
      const x = Math.round(-16 + 5*Math.exp(-j*.25) + 1.9*Math.sin(.6*j + wave));
      const y = 10 - j + flick;
      rect('#ffe6c6',x-Math.floor(w/2),y,w);
      if (w > 1) rect('#e9e1dc',x-Math.floor(w/2),y,w-1);
      if (w > 3) rect('#fff4e6',x-1,y,2);
    }
    oval('#e5d6c8',-12,9,5,4);
    oval('#fff3dd',-13,8,4,4);
    line(brass,-11,11,-16,0,2);
    line(sun,-10,11,-15,0);
    line('#fffde1',-13,10,-19,7);
    line(brass,-12,11,-17,11);
  } else if (layer === 'head') {
    // Ash hair swept away from the mask, which is shown in three-quarter view.
    // Ash-grey swept hair behind the black and amber faceplate.
    tuft(-11,-12,-6,6,6,dark,hair);
    tuft(-6,-16,-6,7,8,dark,light);
    rect(hair,-10,-9,21,8);
    tuft(-11,-7,-4,11,7,dark,hair);
    tuft(-6,-9,-3,11,6,dark,hair);
    line(dark,-11,-8,-4,-5,2);
    line(dark,-4,-5,2,-9,2);
    line(light,-10,-10,-3,-7,2);
    line(light,-3,-7,4,-11,2);
    bits(light,[[-6,-13,8],[-3,-12,8],[6,-10,3,2],[10,-7,2,3]]);
    oval(ink,2,3,11,9);
    oval(mask,2,3,10,8);
    for (const s of [-1,1]) {
      line(mask,2+s*6-2,3,2+s*9-2,-6,5);
      line(mask,2+s*9-1,-5,2+s*10-1,-11,3);
      line(steel,2+s*8,-2,2+s*10,-10);
      line(plate,2+s*9,1,2+s*5,8,2);
      line('#ad642f',2+s*8,0,2+s*3,3,2);
      line('#ffb650',2+s*7,0,2+s*3,2);
      rect(sun,2+s*5,1,2);
      line(brass,2+s*5,7,2+s*2,10);
    }
    tuft(2,-3,1,11,5,plate,'#51414c');
    line('#ffc075',2,4,2,9);
    rect('#fff6cd',2,5,1,2);
    // Black fork with a single gold horn on the brow.
    for (let i=0; i<=13; i++) {
      const x = 5-Math.round(i*.2);
      const half = i < 11 ? Math.ceil(i/5) : 14-i;
      rect(mask,x-half,-15+i,2*half+1);
      if (i > 1) rect('#ae713b',x-half+1,-15+i,2*half-1);
      if (i > 3) rect('#ffce76',x,-15+i,half);
    }
    // Kalpas has an asymmetrical horn emerging above the silver hair.
    line(mask,5,-14,6,-21,2);
    line('#edaf54',5,-13,6,-19);
    line(sun,5,-13,4,-6);
    bits('#ff944a',[[4,-4,1,3],[9,-1],[7,0],[6,1]]);
    bits(white,[[-12,-10,3],[-10,-11,4],[-7,-14,4],[-3,-13,3]]);
    line(brass,-6,-5,-4,-2);
    // Silver fingers at the edge of the mask.
    for (let i=0; i<=2; i++) {
      line(mask,15,4+i*2,11,2+i*2,3);
      line(i ? '#cdc0c2' : white,15,4+i*2,11,2+i*2,2);
      rect('#9f3e38',12,4+i*2,2);
    }
  }
};
