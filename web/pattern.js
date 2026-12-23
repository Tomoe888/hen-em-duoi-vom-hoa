// Printable colour charts and transparent sprites share the gallery's game artwork.
(() => {
  'use strict';
  const ink = 0x121016;
  const hex = rgb => '#' + rgb.toString(16).padStart(6,'0').toUpperCase();
  const channels = rgb => [rgb >> 16, rgb >> 8 & 255, rgb & 255];
  const light = rgb => {
    const [r,g,b] = channels(rgb);
    return (r * 3 + g * 6 + b) / 10;
  };
  function distance(a,b) {
    const [r,g,s] = channels(a), [x,y,z] = channels(b);
    return (r-x)**2 + (g-y)**2 + (s-z)**2;
  }

  function drawActor(g,name) {
    g.clearRect(0,0,48,72);
    if (name === 'Elysia' || name === 'Eden') {
      g.save();
      g.translate(0,5);
      window.pixelScene.drawCast(g,name.toLowerCase());
      g.restore();
    } else window.drawGuest(g,name);
  }

  function chart(name) {
    const sprite = document.createElement('canvas');
    sprite.width = 48;
    sprite.height = 72;
    const g = sprite.getContext('2d');
    drawActor(g,name);
    const rgba = g.getImageData(0,0,48,72).data;

    // A two-cell guard band keeps the neighbours of the outer stroke in bounds.
    const stride = 52, offsets = [-1,1,-stride,stride];
    const raw = new Int32Array(stride * 76).fill(-1);
    for (let i=0; i<48*72; i++) {
      const p = i*4;
      if (rgba[p+3] < 160) continue; // Leave out the translucent shadow on the pier.
      const c = (rgba[p]<<16) + (rgba[p+1]<<8) + rgba[p+2];
      raw[(2+Math.floor(i/48))*stride+2+i%48] = c;
    }
    const cells = raw.slice();
    for (let i=0; i<raw.length; i++) {
      const c = raw[i];
      if (c === -1) continue;
      if (c === 0x452d4a || light(c) < 45) cells[i] = ink;
      for (const delta of offsets) {
        if (raw[i+delta] !== -1) continue;
        if (light(c) < 95) cells[i] = ink;
        else cells[i+delta] = ink;
      }
    }

    let left = stride, right = 0, top = 76, bottom = 0, total = 0;
    const counts = new Map();
    cells.forEach((c,i) => {
      if (c === -1) return;
      const x = i%stride, y = Math.floor(i/stride);
      left = Math.min(left,x); right = Math.max(right,x);
      top = Math.min(top,y); bottom = Math.max(bottom,y);
      counts.set(c,(counts.get(c)||0)+1);
      total++;
    });
    if (!total) throw new Error(window.gameLanguage.t('Không có hình cho ') + name);

    // Prefer frequent swatches but keep tiny high-contrast accents, e.g. a turquoise gem.
    const colors = [ink];
    while (colors.length < 18) {
      let best = 0, next;
      for (const [c,n] of counts) {
        const diff = Math.min(...colors.map(p => distance(c,p)));
        const score = diff * n ** .35;
        if (diff >= 22**2 && score > best) { best = score; next = c; }
      }
      if (next === undefined) break;
      colors.push(next);
    }
    colors.sort((a,b) => light(a)-light(b));
    const palette = colors.map(c => {
      const text = light(c) > 134 ? 0x231e2b : 0xfff5ef;
      const target = channels(text);
      const label = channels(c).map((v,i) => Math.round(.36*v+.64*target[i]));
      return {color:hex(c), label:hex((label[0]<<16)+(label[1]<<8)+label[2]), count:0};
    });
    const codes = new Map();
    for (const [c,n] of counts) {
      const dist = colors.map(p => distance(c,p));
      const index = dist.indexOf(Math.min(...dist));
      palette[index].count += n;
      codes.set(c,index+1);
    }
    const cols = Math.max(40,Math.ceil((right-left+5)/5)*5);
    const rows = Math.max(55,Math.ceil((bottom-top+5)/5)*5);
    const x0 = Math.floor((cols-(right-left+1))/2)-left;
    const y0 = Math.floor((rows-(bottom-top+1))/2)-top;
    const tiles = new Uint8Array(cols*rows);
    cells.forEach((c,i) => {
      if (c !== -1) tiles[(Math.floor(i/stride)+y0)*cols+i%stride+x0] = codes.get(c);
    });
    return {cols,rows,total,palette,tiles};
  }

  // Five rows per glyph. Integer strokes keep both browser and offline PNGs identical.
  const font = {
    0:[7,5,5,5,7],1:[2,6,2,2,7],2:[7,1,7,4,7],3:[7,1,7,1,7],4:[5,5,7,1,1],
    5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,1,2,2],8:[7,5,7,5,7],9:[7,5,7,1,7],
    A:[14,17,31,17,17],B:[30,17,30,17,30],C:[15,16,16,16,15],D:[30,17,17,17,30],
    E:[31,16,30,16,31],F:[31,16,30,16,16],G:[15,16,23,17,15],H:[17,17,31,17,17],
    I:[7,2,2,2,7],J:[7,2,2,18,12],K:[17,18,28,18,17],L:[16,16,16,16,31],
    M:[17,27,21,17,17],N:[17,25,21,19,17],O:[14,17,17,17,14],P:[30,17,30,16,16],
    Q:[14,17,17,19,15],R:[30,17,30,18,17],S:[15,16,14,1,30],T:[31,4,4,4,4],
    U:[17,17,17,17,14],V:[17,17,17,10,4],W:[17,17,21,21,10],X:[17,10,4,10,17],
    Y:[17,10,4,4,4],Z:[31,2,4,8,31],'-':[0,0,7,0,0],'#':[10,31,10,31,10],
    ' ':[0,0,0,0,0],x:[0,5,2,5,0],'*':[10,31,31,14,4]
  };
  function lettering(ctx,str,x,y,s,color) {
    ctx.fillStyle = color;
    for (const char of String(str)) {
      const width = /[0-9Ix -]/.test(char) ? 3 : 5;
      font[char].forEach((bits,j) => {
        for (let i=0;i<width;i++) if (bits & (1 << (width-1-i))) ctx.fillRect(x+i*s,y+j*s,s,s);
      });
      x += (width+1)*s;
    }
  }

  function paint(ctx,name,grid=true) {
    const data = chart(name);
    const {cols,rows,palette,tiles,total} = data;
    const size = grid ? 28 : 20, w = cols*size, h = rows*size;
    const left = grid ? 54 : 0, top = grid ? 138 : 0;
    const width = ctx.canvas.width = w+left*2;
    const height = ctx.canvas.height = grid ? top+h+98+Math.ceil(palette.length/3)*48 : h;
    const rect = (color,x,y,a,b) => {
      ctx.fillStyle = color;
      ctx.fillRect(x,y,a,b);
    };
    const text = (s,x,y,scale=2,c='#48364A') => lettering(ctx,s,x,y,scale,c);
    const two = n => String(n).padStart(2,'0');
    if (grid) rect('#FFFDFA',0,0,width,height);
    tiles.forEach((code,i) => {
      if (!code) return;
      const chip = palette[code-1];
      const x = left + (i%cols)*size, y = top + Math.floor(i/cols)*size;
      rect(chip.color,x,y,size,size);
      if (grid) text(two(code),x+7,y+9,2,chip.label);
    });
    if (!grid) return data;

    const rose = '#B34166', muted = '#775E6E';
    text('*',left,32,8,rose);
    text(name.toUpperCase(),left+66,32,8);
    text(cols+' x '+rows,left+w-338,44,4,muted);
    rect(rose,left+w-163,44,20,20);
    text(total,left+w-126,44,4,rose);
    rect('#D9C3C8',left,96,w,2);
    for (let i=0; i<=Math.max(rows,cols); i++) {
      const line = i%10===0 ? '#8B808B' : i%5===0 ? '#B7ADB4' : '#DDD9DC';
      const weight = i%5===0 ? 2 : 1;
      if (i<=cols) rect(line,left+i*size,top,weight,h+1);
      if (i<=rows) rect(line,left,top+i*size,w+1,weight);
      if (i!==1 && (!i || i%5)) continue;
      if (i<=cols) {
        const x = left+i*size-21;
        text(two(i),x,top-25,2,muted);
        text(two(i),x,top+h+15,2,muted);
      }
      if (i<=rows) {
        const y = top+i*size-19;
        text(two(i),left-32,y,2,muted);
        text(two(i),left+w+18,y,2,muted);
      }
    }
    rect('#D9C3C8',left,top+h+46,w,2);
    palette.forEach(({color,count},i) => {
      const x = left + Math.floor((w+12)/3)*(i%3);
      const y = top+h+72+Math.floor(i/3)*48;
      rect('#91848C',x,y,33,33);
      rect(color,x+2,y+2,29,29);
      text(two(i+1),x+48,y+7,4,rose);
      text(color,x+97,y+9,3);
      text('x'+count,x+244,y+9,3,muted);
    });
    return data;
  }
  window.pixelPatterns = {drawActor,paint};
})();

