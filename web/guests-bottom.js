// Seven wedding guests. Coordinates are relative to the face; Kosma, Mobius
// and Pardofelis are reflected by the stage, along with their accessories.
window.guestArtBottom = function (name, layer, api) {
  const { rect, oval, bits, line, ink, skin, white, dark, hair, light, bob, wave,
    gold, sun, eyes, blink } = api;
  const night = '#22202e', silver = '#c1cde2';

  // Reflected highlights and distinct iris colours below the upper lashes.
  if (layer === 'head' && !blink && name !== 'Su') {
    const highlights = {
      Sakura: '#e6cbff', Kosma: '#ffbc79', Hua: '#82efff',
      Griseo: '#eda8ed', Mobius: '#fcadbd', Pardofelis: '#83edff'
    };
    for (const x of [-4, 6]) {
      const pardoBlue = name === 'Pardofelis' && x === -4;
      const shade = pardoBlue ? '#536dd0' : eyes;
      const edge = pardoBlue ? '#a0ceff' : highlights[name];
      rect(night,x-2,-1,5);
      rect(night,x-1,0,3,3);
      rect(shade,x-1,1,3,3);
      rect(night,x,0,1,2);
      rect(white,x-1,0);
      rect(edge,x,3,2);
      if (name === 'Mobius') rect(edge,x-1,2,3);
    }
  }
  // Taper each section of hair towards the swept tip, keeping the dark edge.
  function lock(x, y, width, height, dx, curve, base = hair, shade = dark) {
    for (let j = 0; j < height; j++) {
      const f = j / (height - 1);
      const w = Math.round((1 - f * f) * width);
      const mid = x + Math.round(dx * f + 4 * curve * f * (1 - f));
      const start = mid - Math.floor(w / 2);
      rect(shade, start - 1, y + j, w + 1);
      if (w > 1) rect(base, start, y + j, w - 1);
    }
  }

  if (name === 'Su') {
    const teal = '#22d4cc', robe = '#fff8f4', suit = '#2e2932';
    if (layer === 'back') {
      lock(9,0,9,20,2,-1,dark,ink);
      lock(-9,0,8,19,-4,2,dark,ink);
      // A pale, windblown tail and a hanging ribbon frame the black trousers.
      lock(-6,12,9,16,-11,-1,'#e8d5b6',dark);
      lock(-6,13,6,13,-9,-1,robe,'#d2bfaa');
      lock(-7,16,5,12,-5,-1,robe,'#bfab9c');
      lock(7,14,5,17,1,1,robe,dark);
      line('#cec8ca',9,19,8,29);
    } else if (layer === 'body') {
      rect(suit, -7, 10, 15, 14);
      rect(white, 0, 12, 1, 9);
      for (const s of [-1,1]) {
        line('#cbaf7d', 4*s, 10, 3*s, 13);
        line('#eadbbc', 3*s, 13, 1*s, 11);
      }
      // Su's long ivory sash and two red ribbon ends at the hip.
      for(let j=0;j<15;j++){
        const x = -6-Math.floor(j*.88)+Math.round(wave*j/12);
        rect('#ae9e97',x-1,15+j,6);
        rect('#f6e9ce',x,15+j,4);
        rect(white,x+1,15+j);
      }
      line('#a12530',6,19,9,28,2);
      line('#ee422c',6,19,11,25);
      // White stole and the red hourglass on its outer edge.
      for (let y = 10; y < 23; y++) {
        const x = 7 - Math.floor((y - 10) * .93);
        rect('#b9afbe', x-2, y, 8);
        rect(robe, x, y, 6);
      }
      bits('#ac5042',[[6,11,4],[5,13,3],[6,14],[5,15],[4,16,3]]);
      bits('#a12629',[[2,20,7,2],[6,22,3,3]]);
      rect(teal,8,21,1,3);
      bits('#63596b',[[-5,24,1,4],[5,24,1,4],[-4,28],[4,28]]);
      rect(night,-6,28,5);
      rect(night,2,28,5);
      // The left glove holds a tiny butterfly; its wings flap independently.
      line(ink,-10,14,-15,8,4);
      line(skin,-9,15,-14,9,2);
      oval('#282332',-15,8,2,2);
      rect('#282332',-17,5,1,3);
      rect('#282332',-14,6,1,3);
      line('#493f45',-17,6,-16,8);
      const wing = wave > 0 ? 4 : 3;
      for (const s of [-1,1]) {
        const edge = -16 + s*wing;
        line('#355b36',edge-1,0,-17,2,3);
        line('#bbee56',edge,0,-16,3,2);
        rect('#effe92',edge,1);
        rect('#5cd189',-16+s*2,4,2);
      }
      rect('#326c52',-16,2,1,3);
      line('#281f2d',8,16,-5,19,3);
      line(skin,8,16,0,18,2);
      bits('#958067',[[-1,18,1,3],[0,18,1,2]]);
    } else if (layer === 'head') {
      rect(hair,-9,-9,19,5);
      lock(-10,-9,6,13,-5,1);
      lock(-9,-9,6,18,1,-2);
      lock(-4,-10,7,10,-5,0);
      lock(7,-9,9,13,8,-1);
      lock(4,-10,7,13,6,-1);
      lock(0,-11,6,15,3,-1);
      // Soft ash-green parting and the slim closed eyelids.
      bits('#949991',[[-6,-12,9],[3,-11,4],[-9,-11,4],[-8,-10,3,2],
        [-3,-10,3,4],[0,-9,2,5],[5,-8,2,4],[-12,-4,2,3]]);
      bits(light,[[-10,-8,3],[-7,-7,3],[-2,-8,2],[6,-8,3],[-12,0,1,3]]);
      for (const x of [-4,6]) {
        rect('#ffe5d9',x-1,2,3);
        rect(night,x-2,1,5);
        rect('#6b5653',x+(x<0?-3:3),0);
      }
      bits('#5c5156',[[-6,-2,3],[4,-2,3]]);
      // Asymmetric aquamarine streak and suspended earrings.
      line('#135470',9,-11,13,1,2);
      line(teal,9,-11,13,0);
      line(teal,13,0,15,4);
      rect('#c4ffff',11,-6,1,3);
      for (const y of [5,9,13]) {
        oval(ink,10,y,1,2);
        rect(teal,10,y-1,1,2);
      }
      line('#d5b27f',-9,6,-12,14);
      rect(teal,-9,6,1,2);
      rect('#4c766b',-10,8,2,3);
      rect('#a0f7d6',-10,8);
      // Su's long pale tail falls past the end of his white stole.
      lock(-12,13,6,16,-7,0,'#e9e2ca','#a79b91');
      line('#fff8dc',-11,14,-17,26);
      bits('#40ded2',[[12,-7],[13,-4],[14,1,1,3],[-6,12],[-7,15]]);
      bits('#c2372d',[[8,22,2],[9,23,2],[9,24,3],[10,25,2],[11,26]]);
    }
  }

  if (name === 'Sakura') {
    const plum = '#34203f', cobalt = '#4254a7', pink = '#cd508c';
    if (layer === 'back') {
      for (const s of [-1,1]) {
        lock(10*s, -3, 12, 29, 4*s, 2*s, pink, ink);
        lock(11*s, -3, 8, 25, 5*s, -s);
        lock(11*s, 2, 5, 20, 6*s, s, '#f283b0',pink);
        lock(12*s, 0, 7, 14, 6*s, -s);
        lock(12*s, 0, 5, 9, 6*s, -s);
        // Long pink ears fit between the shoulders of the back row.
        for (let j = 0; j < 19; j++) {
          const x = s < 0 ? -14 + Math.round(j * .56) : 13 - Math.round(j * .43);
          const y = -30 + j + bob;
          const w = Math.round(3 * Math.sin(j * .132));
          rect(ink,x-w,y,2*w+1);
          if (w) rect('#ffdee0',x-w+1,y,2*w-1);
          if (w > 1) rect('#fff1e8',x-s,y);
          if (w > 1) rect(j<8 ? '#f6abbf' : '#ad3868',x+(w-1)*s,y);
          if (j===9 || j===12) rect(dark,x+4*s,y);
        }
      }
    } else if (layer === 'body') {
      rect('#eee9f3',-6,12,13,11);
      for (const s of [-1,1]) {
        line(plum,9*s-2,10,6*s-2,21,5);
        line(cobalt,9*s-1,14,7*s-1,20,3);
        line('#b0c3f6',9*s-1,15,7*s-1,20);
        line('#9787b7',5*s,16,2*s,22);
      }
      for (let j=0;j<5;j++) {
        rect('#b5a4bf',-7-j,19+j,15+2*j);
        rect('#f6f1f6',-7-j,19+j,13+j);
      }
      bits('#dacddd',[[-9,22,7],[-3,21,4],[0,20,3],[4,21,3],[6,22,2]]);
      bits('#fffafa',[[-7,20,4,2],[-4,19,5,2],[1,19,2]]);
      rect('#f8eef9',-6,24,4,4);
      rect(cobalt,-6,25,3);
      line(plum,3,26,6,24);
      for (const s of [-1,1]) {
        rect('#2c2143',s*4-2,27,5,3);
        rect('#4c78da',s*4-2,27,5);
      }
      // Katana at her right hip. The guard, wrapped grip and scabbard
      // have distinct blue tones to stay legible against pink hair.
      line(plum,12,10,5,25,4);
      line('#2c4ea8',13,11,6,26,2);
      line('#7098fd',13,11,7,25);
      line(plum,10,20,16,14,3);
      line('#89beff',11,21,17,15);
      bits(white,[[13,19],[15,17]]);
      line('#0f3e86',8,18,13,22,3);
      line('#16edff',9,19,14,23,2);
      rect('#e8ffff',10,20,2);
      line('#b87585',-5,16,6,17,4);
      line(skin,-5,16,6,17,3);
      rect('#251e34',6,16,5,4);
      bits('#4c3c6a',[[7,16,2],[7,18,3],[11,17,1,2]]);
      bits('#5885ed',[[-8,14,4,5],[-5,15,2,3]]);
      line(white,-6,14,-7,17);
    } else if (layer === 'head') {
      rect(hair,-9,-10,19,6);
      lock(-10,-8,6,17,2,-2);
      lock(11,-7,6,18,-2,2);
      // Sharp swept side bangs and a pale, gently sloped central fringe.
      lock(-9,-6,7,9,-8,0);
      lock(9,-6,7,9,8,0);
      lock(-7,-10,8,10,-10,1);
      lock(7,-10,9,10,10,-1);
      lock(-2,-11,8,10,-5,0);
      lock(1,-11,8,14,3,-1);
      bits('#ffd2dc',[[-9,-9,19,3],[-6,-12,10,4],[-11,-6,4,2],[7,-6,3,2],
        [-5,-7,3,4],[-1,-9,4,6],[1,-4,2,3],[-12,-4,3]]);
      bits(light,[[-12,-6,4],[-8,-7,3],[-5,-11,5],[1,-11,3],[0,-6,2],[7,-8,2],[-12,3,1,3],[12,3,1,3]]);
      for (const [x,y] of [[4,-17],[12,-14]]) {
        line(plum,6,-12,x,y,4);
        line('#657de3',7,-11,x+1,y+1,2);
        rect('#c0dcff',x+1,y+1);
      }
      rect(plum,7,-12,3,3);
      rect('#a5acdc',7,-12,2);
      bits('#fff4eb',[[-10,-9,2],[-7,-10,5],[3,-8,4],[5,-7,3]]);
      lock(0,-8,6,13,3,0,'#ffe1e4','#da8098');
      for (const s of [-1,1]) {
        lock(s*11,2,5,7,s*7,-s,'#f599b7','#b04375');
        rect('#823674',s*5,2,2);
      }
      line('#3964de',-4,25,-2,28,2);
      // Blue ear cups rest on either side of the dark collar.
      rect(plum,-8,10,17,3);
      for (const s of [-1,1]) {
        oval(plum,7*s,10,4,3);
        oval(cobalt,7*s,10,3,2);
        rect('#95b9ff',7*s-1,9,3);
        rect('#ca527c',7*s+2,10,1,2);
      }
    }
  }

  if (name === 'Kosma') {
    // His sprite is mirrored across the aisle, including the long fringe.
    const sage = '#506956', silver = '#cbcac2', amber = '#ffad68';
    if (layer === 'back') {
      lock(-10,-2,6,18,-3,-2,dark,ink);
      lock(9,1,7,15,2,-1,dark,ink);
      for (const s of [-1,1]) {
        // Outer pair of horns curl back around the head.
        oval('#11121d',13*s,-10+bob,3,5);
        oval('#393745',14*s,-11+bob,1,4);
        line('#12141f',15*s-1,-12+bob,14*s-1,-17+bob,2);
        bits('#abaab1',[[14*s-1,-15+bob,2],[13*s,-9+bob]]);
        // Folded dark wings beneath the mantle.
        lock(9*s,14,10,15,7*s,-s,'#272532',dark);
        lock(10*s,14,7,12,4*s,-s,'#403d46','#22212c');
        rect('#bb805e',12*s,21,2,2);
      }
    } else if (layer === 'body') {
      rect(sage,-7,11,15,12);
      for (let j = 0; j < 7; j++) rect('#f3e4d8',-2+j,11+j,7-j);
      line('#b7a699',-1,11,4,15);
      line('#b7a699',4,11,1,14);
      line(dark,-6,11,-1,20,2);
      rect('#26252d',-7,21,15,3);
      rect('#91523b',-3,21,7);
      // Silver mantle drops down one side and wraps the other shoulder.
      for (let j=0;j<18;j++) {
        const x = -11 + Math.round(j*.4), w = j < 12 ? 9 : 19-j;
        rect('#383641',x-1,10+j,w+2);
        rect(j<9 ? '#cdcac9' : j<14 ? '#858184' : '#545359',x,10+j,w);
        if (j<12) rect('#979296',x+2,10+j,2);
      }
      line('#635f60',-13,8,-9,14,5);
      line('#d9d6d0',-13,8,-9,14,3);
      line(white,-13,7,-10,12);
      line(silver,7,10,9,20,4);
      line('#959093',8,11,10,21);
      line('#deddd8',7,13,1,18,3);
      bits('#23212e',[[8,11,2,3],[6,14,2,2],[10,17,2,2]]);
      oval('#827968',1,19,3,2);
      oval('#292531',1,19,2,1);
      rect('#a85e44',1,19);
      rect('#dbc593',-3,15,1,3);
      // Extend the asymmetric grey mantle over Kosma's green shirt.
      line('#979595',-10,14,-7,28,4);
      line('#d4d3d3',-9,14,-7,25,2);
      line('#656260',-7,22,-7,29);
      line('#eee7cf',-10,12,-4,17);
      // The raised silver pauldron, opposite Kosma's folded wing.
      line('#33353b',-11,14,-17,4,3);
      line('#b1b4b0',-11,14,-17,5,2);
      line('#f6f6ef',-13,11,-17,4);
      bits('#756e68',[[-13,13,2],[-12,14,3],[-11,15,2]]);
    } else if (layer === 'head') {
      rect(hair,-10,-9,20,5);
      lock(-10,-8,7,20,2,-2);
      lock(10,-8,8,15,-2,2);
      lock(-4,-11,6,10,-6,1);
      lock(2,-10,8,12,9,0);
      lock(6,-11,9,15,-6,1);
      bits('#485c52',[[-10,-9,3,4],[-5,-8,5,3],[1,-11,7,4],[2,-7,5,3],[2,-4,3,2]]);
      bits(light,[[-10,-8,3],[-5,-9,3],[0,-9,2],[5,-10,4],[10,-8,2],[3,-5,2]]);
      bits(ink,[[-16,-1,6],[-15,0],[-14,1],[-13,2],[-12,3],[-11,4]]);
      bits(skin,[[-15,0,5],[-14,1,4],[-13,2,3],[-12,3,2]]);
      bits('#b27669',[[-13,1,3],[-12,2,2]]);
      lock(5,-8,8,12,-7,1,'#384b43','#202b28');
      line('#526654',5,-7,1,0);
      for (const s of [-1,1]) {
        // The two longer front horns have an S profile and amber inlays.
        const profile = [8,7,7,8,9,9,8,7,6,6,6,6,6,6,6];
        for (let j = 0; j < profile.length; j++) {
          const x = s*profile[j], w = Math.min(2, Math.floor(j/2),14-j);
          rect('#100e1b', x-w, -22+j, 2*w+1);
          if (w) rect('#373541', x-w+1, -22+j, 2*w-1);
          if (j>2 && j<8) rect('#757083',x+s,-22+j);
        }
        oval(amber,6*s,-12,1,2);
        rect('#fff0b7',6*s,-13);
      }
    }
  }

  if (name === 'Hua') {
    const navy = '#293253', steel = '#8895bb', blue = '#555c93';
    if (layer === 'back') {
      lock(11,1,11,23,-1,3,dark,ink);
      lock(12,1,9,22,-2,3);
      lock(13,5,4,16,-2,3,light,hair);
      // The side ponytail arcs away from Hua's navy jacket.
      lock(12,7,8,19,2,5+wave,dark,ink);
      lock(12,7,6,18,3,5+wave,hair,dark);
      lock(13,9,2,14,4,4+wave,light,hair);
      lock(-9,-3,10,14,0,-2,dark,ink);
      lock(-5,17,7,13,-10,-3,dark,ink);
      lock(-5,17,5,12,-10,-2);
      for(const s of [-1,1]) {
        lock(8*s,16,6,12,4*s,0,'#686ec6',ink);
        lock(8*s,16,4,10,4*s,0,'#282734','#171625');
      }
    } else if (layer === 'body') {
      rect('#39446e',-7,11,15,13);
      rect(skin,-4,14,7,2);
      line(navy,-3,18,-2,22,2);
      rect('#38364e',-7,21,15,3);
      rect('#797c99',-6,23,13);
      rect(night,-1,22,2,3);
      for (const s of [-1,1]) {
        // Short navy jacket over a high neck, bare upper arms and gauntlets.
        line(night,s*7-3,11,s*10-3,14,6);
        line('#474e76',s*7-2,11,s*10-2,14,4);
        line(blue,s*7,12,s*9,14);
        rect(night,s*10-2,16,5,3);
        rect(skin,s*10-1,16,3,2);
        rect(skin,4*s-1,24,3,2);
        rect('#292632',4*s-2,26,5,4);
        rect('#99a1cb',4*s-1,26,1,2);
      }
      line(night,-12,18,-11,22,4);
      line(blue,-11,18,-10,20,2);
      line(night,8,18,3,20,4);
      line(blue,9,18,5,19,2);
      bits('#7878e9',[[4,21],[6,21]]);
      bits(silver,[[7,22,2],[8,21]]);
    } else if (layer === 'head') {
      rect(hair,-9,-9,19,5);
      lock(-10,-9,7,17,3,-2);
      lock(10,-9,7,16,-1,2);
      lock(-5,-10,7,12,-7,2);
      lock(6,-10,7,10,5,0);
      lock(2,-11,7,15,-4,2);
      bits('#8389af',[[-5,-12,10,5],[-8,-10,4,3],[4,-9,4,3],
        [-8,-7,3,2],[0,-7,4,2],[1,-5,2,2],[7,-6,2,2]]);
      bits(light,[[-9,-7,3],[-6,-6,2],[1,-6,3],[6,-7,2],[-11,1,1,3]]);
      for (const s of [-1,1]) {
        // The blue-black clips form mirrored angular brackets.
        lock(11*s,-8,6,7,6*s,-s);
        line('#171821',s*8-2,-13,s*12-2,-9,4);
        line('#171821',s*12-2,-9,s*9-2,-6,4);
        line('#7588eb',s*8-1,-12,s*12-1,-8,2);
        rect('#c4d3ff',s*9,-11);
        line('#3d424e',s*11,-7,s*9,-5);
      }
      oval('#191a2b',-9,7,1,2);
      rect('#aaa8c5',-9,6);
      oval('#27223a',11,8,3);
      rect(white,10,7);
      for (let j = 0; j < 6; j++) rect(navy,-8+j,9+j,17-2*j);
      line(steel,-6,9,0,14,2);
      line(steel,6,9,0,14,2);
      line('#c7d2e3',-5,9,0,13);
      line('#c7d2e3',5,9,0,13);
      // Hua's long slate forelock and periwinkle ends to the ribbon.
      lock(2,-10,5,15,-5,1,'#73789b','#3f4160');
      bits('#b5bbd6',[[1,-9,2],[1,-8],[0,-5,1,3]]);
      bits('#7686f4',[[11,19],[11,20,2],[12,21,2],[13,22],[-10,22,1,3]]);
    }
  }

  if (name === 'Griseo') {
    const blue = '#40568e', ice = '#e6f1ff', periwinkle = '#91b1e4';
    if (layer === 'back') {
      for (const s of [-1,1]) {
        lock(10*s,-2,10,26,5*s,2*s,periwinkle,ink);
        lock(10*s,0,8,23,6*s,2*s);
        lock(12*s,3,4,17,4*s,s,ice,hair);
        lock(12*s,7,5,15,-s,2*s);
      }
    } else if (layer === 'body') {
      for (const side of [-1,1]) {
        line('#778ace',side*12,12,side*15,25,2);
        line(ice,side*11,13,side*15,24);
      }
      // Short, scalloped apron over a powder-blue underskirt.
      rect(blue,-7,11,15,9);
      for (let j=0;j<9;j++) {
        const w = 5 + Math.floor(j/2);
        rect(periwinkle,-w,12+j,2*w+1);
        rect(ice,-w+1,12+j,2*w-1);
      }
      for (const x of [-6,-3,0,3,6]) {
        rect(silver,x,17,1,3);
        rect(white,x-1,20,3);
      }
      rect(night,-4,10,9,2);
      bits(blue,[[-4,12,3,3],[2,12,3,3],[-2,13,5,2],[-2,15,1,3],[2,15,2,2]]);
      rect(gold,-1,13,3,2);
      rect(sun,0,13);
      for (const s of [-1,1]) {
        oval(blue,8*s,14,3,3);
        oval(light,8*s,13,2,2);
        rect(white,4*s-1,21,3,3);
        rect(blue,4*s-2,24,5);
      }
      // A thumb through the palette, with paint along the curved rim.
      oval(ink,-8,17,7,4);
      oval('#e7b88e',-8,17,6,3);
      oval('#ffe9bc',-8,16,6,2);
      bits('#ed557b',[[-13,16,2,2]]);
      bits('#f8ac36',[[-10,14,2,2]]);
      bits('#37bea9',[[-7,14,2,2]]);
      bits('#7d67dd',[[-4,16,2,2]]);
      oval(ink,-7,18,2,1);
      rect(skin,-8,17,3,2);
      const tip = 16 + Math.round(wave*2);
      line(ink,5,21,tip-1,8,3);
      line('#df935c',6,22,tip,9);
      line(silver,tip-2,11,tip,9,2);
      oval(night,tip+1,7,2,3);
      oval('#fbdfca',tip+1,7,1,2);
      bits('#e95889',[[tip,5,3,2],[tip+2,4,2],[tip+3,3]]);
      oval(ink,8,18,3,2);
      oval(skin,8,18,2,1);
    } else if (layer === 'head') {
      rect(hair,-9,-10,19,6);
      lock(-10,-8,8,19,3,-2);
      lock(12,-8,8,19,-2,2);
      lock(-6,-10,8,9,-3,0);
      lock(-3,-11,7,10,2,-1);
      lock(1,-10,6,13,1,-1);
      lock(4,-10,8,9,6,-1);
      bits(ice,[[-9,-9,6,2],[-5,-11,8,3],[0,-8,4,2],[-13,-4,2,4],[11,0,2,5]]);
      bits(light,[[-9,-9,4],[-3,-8,3],[4,-7,3],[-13,2,2],[11,5,2]]);
      bits(dark,[[-11,-16,3],[-9,-18,6],[-4,-17,3],[-2,-16,2,2]]);
      bits(hair,[[-10,-16,5],[-8,-17,5],[-4,-16,2]]);
      // Side beret with a gold butterfly and a white plume.
      oval('#191827',9,-11,8,6);
      oval('#363348',9,-11,7,5);
      line(night,5,-15,13,-6,2);
      line(silver,10,-12,15,-5,2);
      line(white,12,-11,16,-7);
      bits(gold,[[3,-14,3,3],[8,-15,3,3],[5,-12,4,2],[4,-10,2,2],[8,-11,2,2]]);
      bits(sun,[[3,-14,2],[9,-15,2],[6,-12,1,3]]);
      for (const [x,y] of [[-10,-5],[-13,-1],[-11,3]]) {
        oval(dark,x,y,3,3);
        rect(white,x-2,y-1,5,3);
        rect(light,x-1,y-2,3,5);
        rect(silver,x-1,y+1,2);
        rect(blue,x,y);
      }
      line(white,-11,5,-10,10);
      rect(blue,-11,10,3,2);
      // Griseo's gold three-petal clasp, trailing feather and paint on the hem.
      for (const [x,y] of [[5,-16],[8,-13],[4,-12]]) {
        oval('#887057',x,y,2);
        oval('#e3c584',x,y,1);
        rect(sun,x,y-1);
      }
      line('#9baac8',11,-10,15,2,2);
      line('#f7f6ff',11,-11,15,1);
      bits('#728dd5',[[-6,21,3],[-4,20,2],[-2,22]]);
      bits('#cb8997',[[2,20,2],[4,21,2]]);
    }
  }

  if (name === 'Mobius') {
    const black = '#171621', acid = '#b9fb54', jade = '#558d56', pearl = '#ebedf2';
    if (layer === 'back') {
      // Long S-shaped curls, with a second, shorter lock inside each bend.
      for (const s of [-1,1]) {
        lock(10*s,0,12,26,-s,2*s,dark,ink);
        lock(10*s,1,10,23,-s,2*s);
        for (let j=0;j<28;j++) {
          const bend = Math.sin(j*.32 + wave*.4);
          const x = s * (14 + Math.round(3*bend));
          const w = Math.min(4, Math.ceil((28-j)/3));
          rect(ink,x-w,j,2*w+1);
          rect(dark,x-w+1,j,2*w-1);
          if (w>1) rect(hair,x-w+1,j,2*w-2);
          if (w>2 && Math.abs(bend)>.46) rect(light,x-1,j,2);
        }
        lock(12*s,3,7,14,6*s,-3*s);
        lock(14*s,16,7,11,-6*s,2*s);
        lock(14*s,17,3,9,-5*s,2*s,light,hair);
      }
    } else if (layer === 'body') {
      rect(black,-7,10,15,14);
      for (const s of [-1,1]) {
        line('#494658',s*8-2,11,s*10-2,18,5);
        line(pearl,s*8-1,11,s*10-1,17,3);
        line('#96a9ad',s*6-1,11,s-1,19,3);
        line(white,s*6,11,s,19,2);
        line(pearl,s,19,s*5,23);
        line(jade,s*7,15,s*4,20,2);
        line(acid,s*7,15,s*4,20);
        rect(black,s*4-2,24,5,6);
        line(jade,s*5,24,s*3,27,2);
        rect(acid,s*5,24,1,2);
        rect(gold,s*4-1,28,2);
      }
      rect(jade,-1,12,3,4);
      rect(acid,0,12,1,3);
      oval(gold,0,20,1,1);
      // Raised glove with three separated, luminous claw tips.
      line(black,-10,17,-14,13,5);
      line('#494454',-9,18,-13,14,2);
      oval(black,-14,12,4,3);
      for (const i of [-1,0,1]) {
        const x = -14+i*3, y = 6+Math.abs(i);
        line(black,x,12,x+i,y,2);
        line(jade,x,11,x+i,y,2);
        line(acid,x,10,x+i,y);
        rect(light,x+i,y);
      }
      line(black,8,16,3,19,4);
      line(acid,8,18,4,20);
    } else if (layer === 'head') {
      rect(hair,-10,-10,21,6);
      lock(-11,-8,7,16,3,-2);
      lock(13,-8,8,21,-3,2);
      lock(12,-6,5,15,5,-2);
      lock(-5,-10,9,10,-5,1);
      lock(5,-10,8,10,6,-1);
      lock(1,-10,7,14,1,0);
      bits('#e1edb4',[[-9,-8,4,3],[-5,-8,4,2],[0,-7,3,3],[5,-8,4,2],[10,-5,3,3]]);
      bits(light,[[-13,-5,2,4],[-10,-7,3],[-6,-6,2],[1,-5,2],[7,-6,3],[13,1,1,4]]);
      bits('#ff9ab7',blink ? [] : [[-5,2,3],[5,2,3]]);
      // Openwork crown with three swept points and a dark scalloped rim.
      for (const s of [-1,1]) {
        line(black,s*13,-8,s*9,-13,2);
        line(black,s*11,-11,s*6,-7,2);
        line(black,s*6,-7,0,-10,2);
      }
      for (const i of [-1,0,1]) {
        const x = i*7, y = -13+Math.abs(i)*2;
        for (let j=0;j<10;j++) {
          const mid = x+i*Math.round((9-j)*.45), w = Math.floor(j/3);
          rect(black,mid-w,y-12+j,2*w+1);
          if (j>2) rect('#534c58',mid-w+1,y-12+j,1);
        }
        oval(black,x,y,4,5);
        oval(hair,x,y-1,2,3);
        line(black,x-1,y+3,x,y+6,2);
        rect('#696169',x-2,y-3,1,3);
        rect(jade,x-1,y+3,2,2);
        rect(acid,x,y+3);
      }
      oval('#a47147',12,6,2,3);
      oval(dark,12,6,1,2);
      rect(sun,11,5,2);
      line(gold,12,9,11,11);
      // Mobius's linked earrings and narrow pink-green irises.
      oval('#75453f',13,9,2,3);
      oval('#e5ac69',13,9,1,2);
      rect('#35263b',13,8,1,3);
      if (!blink) for (const x of [-4,6]) {
        rect('#253341',x-2,0,5);
        rect('#57aaa0',x-1,1,3);
        rect('#f698ac',x-1,2,3,2);
        rect('#522b43',x,1,1,2);
        rect(white,x-1,1);
      }
    }
  }

  if (name === 'Pardofelis') {
    const sable = '#513c3c', sand = '#dfc3ad', violet = '#7971bb', ivory = '#fff2dd';
    if (layer === 'back') {
      // A spotted tail hooks up beside the shoulder, its tip swaying gently.
      const tip = -19 + Math.round(wave);
      for (const [color,r] of [[night,3],[hair,2],[sand,1]]) {
        line(color,-7-r,21-r,-16-r,19-r,2*r+1);
        line(color,-16-r,19-r,tip-r,15-r,2*r+1);
        line(color,tip-r,15-r,tip-r,7-r,2*r+1);
      }
      oval(sable,tip,6,3,3);
      bits(light,[[tip-1,4,2],[tip-2,5,2]]);
      bits(sable,[[tip,9,3,2],[tip-2,12,2,2],[tip,15,2,2],[-16,19,3,2],[-12,18,2,2]]);
      for (const s of [-1,1]) {
        lock(s*10,0,9,18,s*3,s*2,dark,ink);
        lock(s*11,1,7,15,s*4,s);
        // Dark outer ears, peach lining and pale tufts.
        for (let j=0;j<14;j++) {
          const x = s*(14-Math.floor(j*.35)), y = -23+j+bob;
          const w = Math.min(6,Math.ceil(j*.52));
          rect(night,x-w,y,2*w+1);
          if (w>1) rect(sable,x-w+1,y,2*w-1);
          if (w>2) rect('#d79089',x-w+2,y,2*w-3);
          if (j>7) rect(ivory,x-w+2,y,2*w-4);
          if (j===7 || j===9) rect(light,x+s*w,y,2);
        }
      }
    } else if (layer === 'body') {
      rect(night,-7,10,15,14);
      for (const s of [-1,1]) {
        line(sable,s*8-2,11,s*9-2,16,5);
        line(ivory,s*8-1,11,s*9-1,16,3);
        line(silver,s*6-1,11,-1,17,3);
        line(white,s*6,11,0,17);
        line(gold,s*8,19,0,22);
        rect(violet,s*5-1,17,3,2);
        rect(night,s*4-2,26,5,4);
        rect(sand,s*4-1,26,3);
      }
      line('#46416c',-6,19,-11,27,4);
      line(violet,-5,20,-10,28,2);
      rect(gold,-6,19,3,3);
      oval(gold,0,17,2,2);
      rect(sun,-1,16,2);
      rect(sable,0,18,1,2);
      // White paw charm on the opposite side from the tail.
      line(night,7,18,13,14,4);
      line(violet,8,18,14,14,2);
      oval(night,14,13,5,5);
      oval(ivory,14,13,4,4);
      oval(sable,14,14,2,1);
      bits(sable,[[11,11,1,2],[13,10,2,2],[16,11,1,2]]);
      rect(gold,13,17,3,2);
    } else if (layer === 'head') {
      rect(hair,-10,-10,21,6);
      lock(-11,-8,7,16,3,-2);
      lock(12,-8,7,16,-2,2);
      lock(-4,-10,8,10,-6,0);
      lock(6,-10,8,10,5,0);
      lock(1,-11,8,16,1,0,sable,dark);
      bits(sand,[[-11,-8,5,2],[-7,-9,4,3],[5,-8,4,2],[10,-5,3,3],[-13,-2,2,5]]);
      bits(light,[[-9,-7,3],[-5,-8,2],[6,-7,2],[11,-4,3],[12,1,1,3]]);
      for (let x=-12;x<=12;x++) {
        const y = -15+Math.round(x*x/18);
        rect(night,x,y,1,3);
        rect(sable,x,y+1);
      }
      for (const s of [-1,1]) {
        oval(dark,3*s,-16,3,2);
        oval(sand,3*s,-16,2,1);
        line(light,2*s,-16,4*s,-17);
        for (let j=0;j<6;j++) {
          const x = s*(10+(j%2)), y = 6+2*j;
          oval(sable,x,y,2,2);
          rect(hair,x-1,y-1,3,2);
          rect(light,x-1,y-1,2);
        }
        rect(violet,s*10-1,17,3,2);
        rect(gold,s*10,19,1,2);
      }
      // Silver forehead diamonds and warm taupe centre fringe.
      lock(1,-9,7,14,1,0,'#ad9185','#795e5a');
      bits('#d5bba6',[[0,-5,1,5],[2,-4,1,6]]);
      // Braided bands run from Pardofelis's ears to her centre fringe.
      for (const s of [-1,1]) for (let i=0;i<6;i++) {
        const x=s*(9+i), y=-7+Math.floor(i/2);
        rect('#71514a',x,y,1,3);
        rect(i%2 ? sand : '#fae0c3',x,y+i%2);
      }
      bits('#ffffed',[[11,-20,2],[12,-19,1,2],[13,-18],[-13,-16,2]]);
      for (const y of [-11,-6]) {
        for (let j=-2;j<=2;j++) {
          const w = 2-Math.abs(j);
          rect('#fff1de',1-w,y+j,2*w+1);
        }
        rect(sun,0,y-1,2,2);
        rect(sable,1,y);
      }
    }
  }
};
