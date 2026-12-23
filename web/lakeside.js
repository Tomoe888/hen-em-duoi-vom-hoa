// The same timber jetty, seen at the first date and at the proposal.
(() => {
  const cache = new Map();
  const W = 400, H = 225, shore = 96;
  const round = Math.round;

  function randomStream(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function dot(g, color, x, y, w = 1, h = 1) {
    g.fillStyle = color;
    g.fillRect(round(x), round(y), round(w), round(h));
  }
  function ellipse(g, color, x, y, a, b) {
    for (let j = -b; j <= b; j++) {
      const r = round(a * Math.sqrt(1 - j * j / ((b + .25) ** 2)));
      dot(g, color, x - r, y + j, r * 2 + 1);
    }
  }
  function line(g, c, x, y, xx, yy) {
    const n = Math.max(Math.abs(xx - x), Math.abs(yy - y), 1);
    for (let k = 0; k <= n; k++) dot(g, c, x + (xx - x) * k / n, y + (yy - y) * k / n);
  }
  function bands(g, top, end, colors) {
    const ramp = g.createLinearGradient(0, top, 0, end);
    colors.forEach((c, i) => ramp.addColorStop(i / (colors.length - 1), c));
    dot(g, ramp, 0, top, W, end - top);
  }
  function halo(g, x, y, r, color) {
    const light = g.createRadialGradient(x, y, 0, x, y, r);
    light.addColorStop(0, color);
    light.addColorStop(1, color.slice(0,7) + '00');
    dot(g, light, x-r, y-r, 2*r, 2*r);
  }
  function sparkle(g, color, x, y) {
    dot(g, color, x-1, y, 3);
    dot(g, color, x, y-2, 1, 5);
  }

  function twilight(g, night, random) {
    bands(g, 0, shore, night
      ? ['#161737','#25234d','#474477','#836396','#ed9eaa']
      : ['#785494','#ae72ae','#ee92ae','#ffb695','#ffddac']);
    const x = night ? 228 : 194, y = night ? 53 : 74;
    halo(g, x, y, night ? 55 : 97, night ? '#93bff695' : '#ffe693ed');
    halo(g, x, y, 31, night ? '#b8e1ffa7' : '#fff3adb8');
    for (let i = 0; i < (night ? 155 : 27); i++) {
      const sx = random()*W, sy = random()*63;
      if (i%13 === 0) sparkle(g, '#fff7de', sx, sy);
      else dot(g, i%3 ? '#ffedf589' : '#fff5d5', sx, sy);
    }
    ellipse(g, night ? '#f0ecff' : '#fff8c6', x, y, 13, 13);
    if (night) {
      ellipse(g, '#d1d5f5', x+6, y-4, 3, 2);
      ellipse(g, '#dadbf7', x+3, y-8, 2, 1);
      ellipse(g, '#dddff7', x-5, y+6, 4, 2);
      ellipse(g, '#e5e1ff', x-2, y+2, 2, 2);
    }
    // Broken cloud edges catch the last light along the underside.
    for (const [cx, cy, s] of [[102,41,37],[295,30,31],[237,62,28],[136,62,17],[268,51,19],[74,53,21],[135,34,12],[254,26,12]]) {
      const light = night ? '#c693bf87' : '#ffe1ac';
      const body = night ? '#5b5087' : '#ffb9ab';
      const base = night ? '#9573a1' : '#ffceaa';
      ellipse(g, light, cx, cy, s, 1);
      for (let i=-s; i<s; i+=4) {
        const h = round((1-Math.abs(i/s))*(.16+random()*.24)*s);
        ellipse(g, base, cx+i, cy-h/2, 7, round(h/2));
        if (h>2) ellipse(g, body, cx+i, cy-h/2-2, 5, round(h/2));
      }
      for (let i=0; i<8; i++) dot(g, i%2 ? base : light, cx+(random()*2-1)*s*1.4, cy+random()*5, 2+random()*s*.5);
    }
    for (let i=0; i<38; i++) dot(g, night ? '#edb1bf69':'#fff4ba98', 100+random()*193, 69+random()*19, 3+random()*18);
    if (!night) for (const [bx,by] of [[155,53],[164,49],[176,52],[144,51]]) {
      dot(g, '#8b5478', bx, by, 2);
      dot(g, '#8b5478', bx-2, by-1, 2);
      dot(g, '#8b5478', bx+2, by-1, 2);
    }
  }

  function horizon(g, night, random) {
    const slopes = [
      [[0,44],[79,54],[117,71],[136,64],[157,73],[177,75],[199,88],[223,79],[241,70],[254,74],[283,54],[310,67],[385,38],[400,50]],
      [[0,55],[63,57],[104,70],[145,76],[161,82],[191,91],[232,83],[257,79],[310,63],[400,50]],
      [[0,76],[89,67],[115,81],[156,87],[183,94],[209,95],[237,86],[300,84],[340,70],[400,67]],
    ];
    const hills = night ? ['#756095','#514977','#413960'] : ['#db87a1','#b97192','#86567f'];
    slopes.forEach((ridge, i) => {
      for (let n=1; n<ridge.length; n++) {
        const [ax,ay] = ridge[n-1], [bx,by] = ridge[n];
        for (let x=ax; x<bx; x++) {
          const y = round(ay+(by-ay)*(x-ax)/(bx-ax) + Math.sin(x*.3)*.8 - random()*1.5);
          dot(g, hills[i], x,y,1,shore-y);
          if (i===2 && random()<.45) {
            dot(g,hills[i],x,y-random()*5,1,5);
          }
        }
      }
    });
    halo(g, 195, 91, 61, night ? '#ffa2bf4a' : '#ffd38fce');
    const roof = night ? '#302646' : '#6b4368';
    const wall = night ? '#564769' : '#ad6382';
    const shade = night ? '#372e59' : '#805170';
    const glow = night ? '#ffcf83' : '#ffce91';
    function house(x,base,w,h,tower=false) {
      const top = base-h;
      dot(g,wall,x,top,w,h);
      dot(g,shade,x,top,Math.ceil(w*.45),h);
      dot(g,roof,x,top,w,1);
      const rise = tower ? 12 : Math.floor(w*.36);
      for (let i=0; i<rise; i++) {
        const a = Math.floor((w/2+1)*(1-i/rise));
        dot(g,roof,x+w/2-a,top-i,2*a+1);
        dot(g,night?'#906184':'#ed9e8f',x+w/2+a,top-i);
      }
      if (tower) {
        dot(g,roof,x+w/2,top-rise-5,1,7);
        dot(g,glow,x+w/2,top-rise-5);
        dot(g,shade,x-1,top+6,w+2,2);
        dot(g,glow,x+2,top+2,w-4,3);
      }
      for (let j=base-4; j>top+1; j-=4) {
        for (let k=x+2; k<x+w-1; k+=3) dot(g,random()>.27?glow:roof,k,j,1,2);
      }
    }
    for (let i=0; i<24; i++) house(234+random()*96,92,6+round(random()*7),4+round(random()*9));
    house(258,92,8,21,true);
    house(268,92,13,16);
    house(281,92,7,25,true);
    for(let x=220; x<337; x+=9) house(x,95,9+round(random()*3),4+round(random()*5));
    for(let x=65; x<140; x+=10) house(x,95,8+round(random()*5),5+round(random()*5));
    for (const start of [0,217]) {
      dot(g,roof,start,94,start===0?156:181,2);
      for(let i=0; i<37; i++) dot(g,glow,start+random()*154,94,1+random()*2);
    }
    halo(g,267,92,22,'#ff9e6855');
  }

  function water(g, night, random) {
    bands(g,shore,171,night ? ['#8f6b9e','#534d89','#343763','#252847'] : ['#ffb895','#d8889b','#a9759a','#635383']);
    g.globalAlpha=.36;
    for (let y=0; y<65; y++) {
      const shift = round((random()-.5)*(y*.33+3));
      g.drawImage(g.canvas,0,shore-1-y,W,1,shift,shore+y,W,1);
    }
    g.globalAlpha=1;
    const light = night ? '#ffe6ab' : '#fff6c5';
    const x = night ? 228 : 194;
    for(let i=0; i<920; i++) {
      const y=shore+random()*63, k=(y-shore)/63;
      const ripple = night ? ['#a2ace564','#1f225d4a','#ffd0ce60'] : ['#fff4b664','#6539774a','#eeb9d76f'];
      dot(g,ripple[i%3],random()*400,y,1+random()*(2+k*16));
    }
    for(const sx of [96,115,138,227,252,261,285,305,x]) {
      const primary=sx===x;
      for(let i=0; i<(primary?128:24); i++){
        const dy=random()*(primary?61:27);
        const spread=(primary ? 24 : 4)+dy*.22;
        const dx=(random()-.5)*spread;
        dot(g,primary && i%3 ? light : '#ffd488a8',sx+dx-random()*5,shore+dy,1+random()*(primary?15:3));
      }
    }
    halo(g,x,105,29,night?'#cceaff69':'#fff0838f');
  }

  function jetty(g, night, random) {
    const board = night ? ['#554467','#654f6f','#564063','#47375a'] : ['#b77879','#cd8982','#ae7175','#9e6874'];
    const edge = night ? '#272141':'#573147';
    const lip = night ? '#997392':'#f9b490';
    const left=y=>114-(y-151)*.88;
    dot(g,edge,0,151,W,74);
    for(let y=151, n=0; y<H; n++) {
      const h=6+n;
      for (let j=0; j<h-1; j++) {
        const l=round(left(y+j));
        dot(g,j===0?lip:board[n%4],l,y+j,W-2*l);
      }
      for(let i=0; i<18; i++) dot(g,i%3?'#38193425':'#fcd79f42',left(y)+random()*(365-2*left(y)),y+1+random()*(h-3),2+random()*18);
      const seam=n%2?265+3*n:144-4*n;
      line(g,edge,seam,y,seam+(n%2?3:-3),y+h-1);
      for(const x of [seam-4,seam+4,left(y)+12,W-left(y)-12]) dot(g,edge,x,y+2,2);
      y+=h;
    }
    halo(g,198,155,62,night?'#f7b39640':'#ffcd907d');
    for(const side of [1,-1]) {
      const map=x=>side===1?x:W-x;
      for(let x=0; x<8; x++) line(g,x<2?lip:edge,map(106+x),151,map(42+x),224);
      for(const [x,y] of [[117,150],[83,189]]) {
        dot(g,edge,map(x)-6,y-17,13,22);
        dot(g,board[2],map(x)-4,y-16,9,19);
        dot(g,lip,map(x+3)-1,y-16,2,19);
        dot(g,edge,map(x)-7,y-18,15,5);
        dot(g,lip,map(x)-6,y-18,13,2);
        dot(g,lip,map(x)-6,y-9,13,1);
      }
      for(let i=0; i<34; i++) {
        const t=i/34;
        dot(g,edge,map(117-i),140+38*t+9*Math.sin(Math.PI*t),1,5);
        dot(g,lip,map(117-i),140+38*t+9*Math.sin(Math.PI*t),1,1);
      }
      lamp(g,map(117),132);
      lamp(g,map(83),171);
    }
    for(let i=0; i<76; i++) {
      const y=154+random()*71;
      const x=left(y)+random()*(W-2*left(y));
      dot(g,'#5a31486e',x+1,y+1,3);
      dot(g,night ? '#f69ec1' : '#ffccd2',x,y,2+random());
      if(i%3===1) dot(g,'#ffe9ce',x+1,y-1);
    }
  }
  function lamp(g,x,y) {
    halo(g,x,y-8,22,'#ff9877a3');
    dot(g,'#3c233b',x-6,y-14,13,14);
    dot(g,'#ffa15d',x-4,y-12,9,10);
    dot(g,'#fff5aa',x-3,y-11,7,8);
    for (const j of [-3,3]) dot(g,'#c86c44',x+j,y-12,1,10);
    dot(g,'#3c233b',x-7,y-15,15,2);
    dot(g,'#77405a',x-5,y-17,11,2);
    dot(g,'#3c233b',x-2,y-19,5,2);
    dot(g,'#ffcf80',x-1,y-20,3);
    halo(g,x,y-7,10,'#fffca3a1');
  }

  function cherry(g, night, random, mirror) {
    const bark=night?['#201733','#362044','#4c3357','#8e557b']:['#382039','#572842','#7d4054','#c57172'];
    const flowers=night?['#2a1d46','#4e2a5b','#793b75','#a9508d','#e08cb3','#ffb6cc']:['#733353','#a04068','#cf5780','#ee7c99','#ffabba','#ffdee0'];
    const X=x=>mirror?W-1-round(x):round(x);
    function branch(nodes) {
      for(let i=1; i<nodes.length; i++){
        const [x,y,r]=nodes[i-1], [xx,yy,rr]=nodes[i];
        const d=Math.max(Math.abs(xx-x), Math.abs(yy-y));
        for(let k=0; k<=d; k++){
          const t=k/d, w=round(r+(rr-r)*t), u=X(x+(xx-x)*t), v=round(y+(yy-y)*t);
          if(w<=1) {dot(g,bark[0],u,v,w+1,w+1);continue;}
          const rim=mirror?-1:1;
          ellipse(g,bark[0],u,v,w,w);
          ellipse(g,bark[1],u+rim*round(w*.25),v-1,round(w*.7),round(w*.7));
          if(w>3) ellipse(g,bark[2],u+rim*round(w*.62),v-1,round(w*.28),round(w*.4));
          if(w>7) dot(g,bark[3],u+rim*(w-1),v,1,2);
        }
      }
    }
    function cluster(x,y,r,start=0) {
      for(let i=0; i<20; i++) {
        const a=random()*Math.PI*2, l=Math.sqrt(random())*r;
        const u=X(x+Math.cos(a)*l), v=round(y+Math.sin(a)*l*.68);
        const w=round(r*(.16+random()*.24))+1, h=round(w*.71);
        const s=Math.max(0,Math.min(3, start+round((y-v)/r*2+random()*.9)));
        ellipse(g,flowers[s],u,v,w,h);
        ellipse(g,flowers[s+1],u,v-2,w-1,h-1);
        for(let k=0; k<w+3; k++) {
          const dx=round((random()*2-1)*w), dy=round(-random()*(h+2));
          dot(g,flowers[s+(k%3===0?1:2)],u+dx,v+dy,1+random()*2,1+random());
        }
      }
      for(let i=0; i<20; i++) dot(g,flowers[2+i%4],X(x+(random()*2.7-1.35)*r),y+(random()*2-1)*r,1+random(),1+random());
    }
    const rise=mirror?12:0;
    for(const [x,y,r] of [[4,63,26],[29,32,30],[60,6,26],[65,49,24],[85,34,18],[99,3,21],[121,8,13],[41,70,16],[4,97,21]]) cluster(x,y-rise,r,1);
    branch([[4,182,24],[29,134,16],[23,100,13],[46,62-rise,10],[77,30-rise,7],[116,21-rise,4],[145,3,2],[169,6,0]]);
    branch([[29,93,9],[10,66,6],[-6,37,3]]);
    branch([[39,68-rise,7],[75,57-rise,5],[93,41-rise,3],[127,35-rise,2],[151,21-rise,0]]);
    branch([[19,122,6],[45,92-rise,4],[64,83-rise,3],[86,62-rise,1],[113,66-rise,0]]);
    branch([[53,59-rise,5],[65,16,4],[56,-2,2]]);
    branch([[49,90-rise,3],[74,91-rise,1],[97,78-rise,0]]);
    for(const [x,y,r,s] of [[4,67,28,0],[19,34,27,0],[30,10,24,1],[57,7,25,1],[76,20,17,1],[91,2,21,2],[115,10,16,1],[144,2,16,2],[164,4,8,1],[39,52,13,1],[59,44,12,1],[82,40,14,2],[102,37,11,2],[119,32,12,1],[131,29,7,2],[77,62,12,1],[89,61,9,2],[101,65,6,2],[57,84,9,1],[73,84,7,2],[82,85,5,1],[9,98,18,1]]) cluster(x,y-rise,r,s);
  }

  function embankment(g,night,random){
    const leaves=night?['#161a31','#202541','#283952','#47516b','#6c8291']:['#241f35','#332842','#3f3d4f','#53605c','#8d935f'];
    const blooms=night?['#c1659a','#ff98ac','#cec3ff','#f5ae8b']:['#ed6898','#ffbec2','#c3a0da','#f8a363'];
    for(const flip of [false,true]){
      const X=x=>flip?W-x:x;
      for(let i=0; i<550; i++) {
        const y=126+random()*107;
        const limit=y<177?75+12*Math.sin(y*.24):76+(y-177)*1.44;
        const x=random()*limit;
        const r=2+round(random()*6);
        ellipse(g,leaves[i<250?0:i%3],X(x),round(y),r+1,r);
      }
      for(let i=0; i<300; i++){
        const x=random()*146, y=round((x>74?176+(x-74)*.69:136)+random()*78);
        const u=X(x), v=y-round(4+random()*11);
        line(g,leaves[2+i%3],u+2,y,u,v);
        dot(g,leaves[3],u-3,v+4,3,2);
        dot(g,leaves[4],u+1,v+3,3);
        if(i%3===0){
          const color=blooms[Math.floor(random()*4)];
          dot(g,leaves[0],u-2,v,5,3);
          dot(g,color,u-2,v-1,5,2);
          dot(g,color,u-1,v-2,3,5);
          dot(g,'#fff0ad',u,v,1,1);
          dot(g,'#ffe5d4',u-1,v-2,2);
        }
      }
    }
  }
  function garland(g,night) {
    for(let x=86; x<=310; x++){
      const y=round(24-(x-200)**2*.0016);
      dot(g,night?'#271f41':'#73415d',x,y);
      if(x%16) continue;
      const dy=x%32?3:6;
      dot(g,'#754760',x,y,1,dy);
      halo(g,x,y+dy,10,night?'#ffac5999':'#ffdc9d77');
      dot(g,'#ffbf7a',x-1,y+dy,3,4);
      dot(g,'#fffbcc',x-1,y+dy+1,3,2);
      dot(g,'#fff4ae',x,y+dy,1,5);
    }
  }
  function scenery(night) {
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const g=canvas.getContext('2d');
    g.imageSmoothingEnabled=false;
    const random=randomStream(1989);
    twilight(g,night,random);
    horizon(g,night,randomStream(35));
    water(g,night,randomStream(46));
    jetty(g,night,randomStream(25));
    garland(g,night);
    cherry(g,night,randomStream(592),false);
    cherry(g,night,randomStream(4566),true);
    embankment(g,night,randomStream(5438));
    return canvas;
  }
  function swan(g,x,y,d,night) {
    const white=night?'#dfd9ff':'#fff2df', shade=night?'#afa6d5':'#edb6ae';
    dot(g,'#ead0ee70',x-13,y+4,23);
    dot(g,'#ffdbcb8c',x-4,y+6,8);
    ellipse(g,shade,x,y+1,7,2);
    ellipse(g,white,x,y,6,2);
    dot(g,white,x-7*d,y-2,2,2);
    dot(g,shade,x-3,y+1,5);
    dot(g,white,x+4*d,y-6,2,7);
    dot(g,white,x+5*d,y-8,2,4);
    dot(g,white,x+6*d-1,y-8,4,3);
    dot(g,'#68334a',x+7*d,y-7);
    dot(g,'#ef9155',x+9*d-1,y-6,3);
  }
  window.paintLake = function paintLake(g,time,night=false) {
    if(!cache.has(night)) cache.set(night,scenery(night));
    g.drawImage(cache.get(night),0,0);
    const t=time/1000;
    for(let i=0; i<64; i++) {
      const phase=Math.sin(t*1.8+i*2.65);
      const x=(i*89)%220+88+Math.sin(t*.7+i)*4, y=(i*23)%46+99;
      if(phase>.2) dot(g,night?'#eee1fc80':'#ffddbbac',x,y,1+phase*5);
      if(phase>.96&&i%4===0) sparkle(g,'#fff5c6',x,y);
    }
    const drift=Math.sin(t*.32)*4;
    swan(g,117+drift,116+Math.sin(t*.85),1,night);
    swan(g,144+drift,119+Math.sin(t*.85+1),-1,night);
    for(let i=0; i<39; i++) {
      const speed=6+(i*17)%12;
      const y=(i*97+t*speed)%227;
      const x=(i*61+Math.sin(t*.8+i)*8+y*.37)%403;
      if(i<19||night) {
        const f=.5+.5*Math.sin(t*1.3+i*53);
        const fx=24+(i*41)%352+Math.sin(t*.62+i)*5;
        const fy=(i*13)%109+82+Math.cos(i*3+.52*t)*6;
        if(f>.58) {
          halo(g,fx,fy,5,'#ffb74380');
          dot(g,f>.85?'#ffffac':'#ffbd78',fx,fy,1+(f>.97),1+(f>.97));
        }
      }
      if(y>176&&x>128&&x<272)continue;
      const w=1+round(1+Math.cos(i+t*2.1));
      dot(g,i%2?'#ffe1e6':'#ff9ab8',x,y,w);
      if(w===3)dot(g,'#ffe1db',x+1,y-1,2);
    }
  };
})();
