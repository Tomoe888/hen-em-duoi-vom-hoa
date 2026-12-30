// Instant prints for the journal.
window.filmAlbum = (() => {
  function draw(canvas, index, answers) {
    if (canvas.width !== 32 || canvas.height !== 32) canvas.width = canvas.height = 32;
    const g = canvas.getContext('2d');
    const ink='#432544', paper='#fff4d9', pink='#ff96b4', rose='#b63d65', gold='#ffca73';
    const plum='#802e4c', blue='#678fb0', peach='#ffccb0';
    const flower = answers[0] ? paper : pink;
    const r = (color,x,y,w=1,h=1) => { g.fillStyle=color; g.fillRect(x,y,w,h); };
    function disk(c,x,y,a) {
      for (let j=-a; j<=a; j++) {
        const b = Math.round(Math.sqrt(a*a-j*j));
        r(c,x-b,y+j,2*b+1);
      }
    }
    function bloom(x,y) {
      r(flower,x-2,y-1,5,3);
      r(flower,x-1,y-2,3,5);
      r('#f79551',x,y);
    }
    function heart(x,y) {
      r(rose,x,y,2); r(rose,x+3,y,2);
      r(rose,x,y+1,5); r(rose,x+1,y+2,3); r(rose,x+2,y+3);
    }
    function head(x,y,c) {
      disk(ink,x,y,6); disk(c,x,y,5);
      r(peach,x-3,y,7,4); r(c,x,y);
      for(const d of [-2,2]) r(ink,x+d,y+1,1,2);
      r(paper,x-3,y-3,3);
    }
    r('#ffeccc',0,0,32,32);
    r('#e3b598',0,30,32,2);
    r(ink,2,2,28,24);
    if (index < 0) {
      r('#94738a',10,10,12,9); r('#94738a',13,8,5,2);
      disk(ink,16,14,3); r('#c29ba5',15,12,2,2);
      return;
    }
    const skies=['#96bbac',blue,'#8e5871','#795892','#9d7376','#e8a06e','#a27675','#494877','#699389','#624980'];
    r(skies[index],3,3,26,22);
    for (const [x,y] of [[6,7],[22,9],[16,4],[26,18],[8,21]]) r('#ffd9b3',x,y,2);
    switch(index) {
      case 0:
        for (const [x, color] of [[10,pink],[22,plum]]) {
          disk(ink,x,18,7); disk(color,x,18,6);
          r(peach,x-5,19,10,5); r(color,x,18,2,3);
          r(ink,x-4,22,3); r(ink,x+2,22,3);
          r(paper,x-3,14,3);
        }
        r('#85ac94',3,23,26,2);
        bloom(13,13);
        r(peach,3,9,5,16); r(peach,4,8,3);r('#fff0da',4,10,3,3);
        break;
      case 1:
        if (answers[1]) {
          for(let i=0;i<9;i++){
            r(paper,3+i,19-i,5,6);
            r(plum,24-i,19-i,5,6);
          }
          r(peach,11,11,10,5);
          for(let i=0;i<3;i++)r('#cc836c',14+i*2,12,1,4);
        } else {
          for(const [x,c] of [[10,'#ae7298'],[21,'#644261']]){
            r(ink,x-3,4,7,6); r(c,x-2,4,5,7);
            disk(ink,x,15,6); disk(c,x,15,5);
            r(x===10 ? '#dd97ae':'#a46a80',x-2,18,4);
          }
          for (const [x,y,w] of [[4,10,8],[20,11,6],[12,14,8],[4,17,5],[17,20,9],[6,22,9]]) r('#bfdeeb',x,y,w);
        }
        heart(14,5);
        break;
      case 2:
        r(ink,4,5,13,13); disk('#edd499',10,11,5);disk(plum,10,11,2);
        head(21,13,plum); head(12,18,pink);
        r('#ffd78a',19,12,3);
        break;
      case 3:
        r(ink,6,6,20,13); r('#d47ba3',8,8,16,9);
        r(ink,14,19,4,3);r(peach,9,22,14,2);
        heart(14,11);
        for(let i=0;i<7;i++)r(i%2?gold:paper,4+i*3,5+(i*5)%16,2,2);
        break;
      case 4:
        r(ink,6,11,20,11);r(gold,7,12,18,9);r(paper,5,10,20,4);
        r(rose,14,11,3,10);r(rose,10,8,11,3);
        r(pink,11,7,3,2);r(pink,17,7,3,2);
        r(paper,19,16,5,4);r(rose,20,17,3);
        break;
      case 5:
        // The shopkeeper photobombs the shot with two thumbs up.
        r(ink,11,6,10,6);r(ink,12,5,8);r(ink,13,4,6);
        r(peach,13,7,6,5);r(ink,14,8);r(ink,17,8);r(rose,15,10,2);
        for(const x of [5,22]) {
          const thumb = x===5?8:23;
          r(ink,x,8,5,4);r(ink,thumb-1,5,3,3);
          r(paper,x+1,9,3,2);r(paper,thumb,6,1,3);
        }
        for(const x of [10,22]){
          r(ink,x-5,12,11,5);r(ink,x-4,17,9,2);r(ink,x-3,19,7,2);
          r(paper,x-4,13,9,4);r(paper,x-3,17,7,2);
          const cat = (x===10) !== Boolean(answers[4]);
          r(cat?rose:blue,x-4,13,9);
          if (cat) {
            r(plum,x-2,15,5,3);r(plum,x-2,14);r(plum,x+2,14);
            r(peach,x-1,16);r(peach,x+1,16);
          } else {
            r(blue,x-2,15,3,3);r(blue,x-3,16,5);r(blue,x+2,15,1,3);r(paper,x-1,16);
          }
        }
        break;
      case 6:
        r(ink,5,4,22,21);r(rose,6,5,20,3);
        for(const x of [9,15,21])r(gold,x,3,1,4);
        window.pixelScene.calendarPage(g,6,8);
        break;
      case 7:
        for(const x of [7,23]) {
          r(gold,x,5,1,5);r(gold,x-2,7,5);r(paper,x,7);
        }
        disk(ink,11,16,7);disk(ink,20,16,7);
        disk(pink,11,16,6);disk(plum,20,16,6);
        r(paper,8,12,4);r('#dc7896',19,12,4);
        r(pink,8,21,8,4);r(plum,16,21,7,4);heart(14,5);
        break;
      case 8:
        r(ink,5,6,22,17);r(paper,6,7,20,15);
        for(let i=0;i<13;i++) {
          const a = 2*Math.PI*i/13;
          r(i===12?'#9543b0':plum,15+Math.round(8*Math.cos(a)),13+Math.round(6*Math.sin(a)),2,3);
        }
        heart(14,13);
        break;
      case 9:
        for(let i=0;i<=6;i++) bloom(7+3*i,5+(i-3)**2);
        const hair = ['#ebdfc9','#9caaaa','#e6edf6','#373049','#488488','#ffe3a0','#8797c5','#ffbed6','#bbd8fc','#caf58a','#e9bb99'];
        hair.forEach((c,i) => {
          const x = i<6 ? 5+i*4 : 7+(i-6)*4, y = i<6 ? 8 : 11;
          r(c,x-1,y,3,2);r(peach,x,y+2);
        });
        r(paper,6,19,20,6);head(11,18,pink);head(21,18,plum);
        r(gold,8,14,6); r(gold,18,14,6);bloom(16,22);
        break;
    }
    r('#d99a8a',11,27,10);
    r(rose,14,27,4);
  }
  return {draw};
})();
