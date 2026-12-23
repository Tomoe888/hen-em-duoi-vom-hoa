// Optional vignettes are deliberately separate from the numbered story lines.
// A visit is ephemeral, including during a replay. Every answer returns to the same line.
window.dateMoments = (() => {
  const say = (speaker,text) => ({speaker,text});
  const ellie = text => say('Elysia',text);
  const eden = text => say('Eden',text);
  const talk = (question,...answers) => ({
    label:'Trò chuyện với Eden', effect:'heart',
    start:{...eden(question), choices:answers.map(a=>a[0])},
    reply:i=>[ellie(answers[i][1]),eden(answers[i][2])],
  });
  const prop = (label,x,y,effect,a,b) => ({label,x,y,effect,start:ellie(a),reply:()=>[eden(b)]});
  const chapters = [
    [
      prop('Chọn quýt',94,90,'fruit','Eden, em chọn được quả quýt ngọt nhất chợ rồi. Chị đoán em biết bằng cách nào không?',
        'Vì em vừa ăn thử một múi. Còn một sợi xơ trắng ở khóe môi em kìa. Để chị.'),
      talk('Ellie, em cứ đi giật lùi thế kia, định nhìn chị đến bao giờ?',
        ['Xin khoác tay','Thế chị cho em khoác tay đi. Em nhìn chị mà vẫn đi thẳng được đấy ♪','Được thôi. Qua khỏi chợ cũng đừng vội buông nhé.'],
        ['Trêu Eden','Em đang tập nhận ra lúc chị ngượng. Hình như vành tai trái đỏ trước nhỉ?','Bây giờ thì cả hai bên rồi. Em lại gần kiểm tra đi.']),
      prop('Bẻ bánh mì',271,91,'steam','Cái bánh nóng quá! Chị cầm đầu bên kia đi, mình đếm đến ba nhé.',
        'Một… Ôi, em bẻ rồi à? Vậy cho chị đổi nửa giòn lấy một chút bơ trên tay em nhé.'),
    ],[
      prop('Ngắm thiên nga',130,116,'water','Chị xem, cứ hễ em giơ máy lên là hai bạn ấy lại quay lưng.',
        'Hay em đưa máy cho chị? Hình như có một cô gái còn đáng chụp hơn cả đôi thiên nga.'),
      talk('Em có muốn ngồi thêm một lát không? Thuyền vừa rời bến rồi.',
        ['Tựa vai chị','Vậy cho em mượn vai chị đến chuyến sau. Quá giờ có tính phí không ạ?','Có. Một buổi chiều nữa, cũng ở đây, cũng chỉ có hai chúng ta.'],
        ['Rủ chị đi dạo','Mình thử đi hết bến xem ai đếm được nhiều chiếc thuyền hồng hơn nhé?','Chị nhận thua trước. Từ lúc tới đây, chị chỉ để ý một màu hồng thôi.']),
      prop('Soi bóng đèn bên bến',282,122,'light','Em vừa chạm tay xuống nước, một ngọn đèn bỗng vỡ thành cả trăm đốm sáng.',
        'Giữ bàn tay ở đấy nhé. Chị muốn nhớ ánh sáng trông thế nào khi lọt qua kẽ tay em.'),
    ],[
      prop('Lật bản nhạc',169,96,'notes','Sao ở lề bản nhạc lại có hình một cái tai nhọn thế này?','Chỗ ấy chị định ghi “lắng nghe”. Vẽ em vào dễ nhớ hơn nhiều.'),
      talk('Ellie, chị để ghế sát thế này, em có đủ chỗ không?',
        ['Nhích gần thêm','Vẫn còn một khoảng bằng ngón út này. Phí quá đi mất.','Vậy móc tay với chị nào. Chúng mình mỗi người vẫn còn một tay để đàn.'],
        ['Xin nghe bản nháp','Em muốn nghe đoạn chị cứ đàn rồi lại xóa ấy. Cho riêng em thôi, được không?','Được. Nếu đến cuối em vẫn muốn nghe lại, chị sẽ giữ nó.']),
      prop('Thử phím đàn',277,108,'notes','Đô, mi, son… Chết rồi, nốt tiếp theo em chỉ nhớ được bằng cách hát thôi.',
        'Cứ hát đi, Ellie. Chị tìm được phím đàn rồi, nhưng chị thích nghe giọng em hơn.'),
    ],[
      prop('Xem khung chat',98,80,'screen','Có người nhắn “Bài này mẹ mình cũng thuộc”. Em đọc đi đọc lại câu đó từ nãy.',
        'Chị cũng thấy. Khi thu bài này, chị cứ tưởng mình viết cho đúng một người nghe.'),
      {...talk('Ellie, em còn ở đầu dây bên kia chứ?',
        ['Ở lại nghe chị','Em đây. Em tắt loa ngoài rồi. Giờ chỉ có em nghe chị thôi.','Ừ. Cho chị một phút nhé. Nghe em thở bên kia, chị thấy dễ nói hơn rồi.'],
        ['Xin chị đợi','Chị chờ em đóng cửa một chút nhé. Em muốn ngồi xuống nghe chị cho đàng hoàng.','Chị đợi. Đừng cuống lên, em vừa va vào góc bàn phải không?']),label:'Nghe điện thoại của Eden'},
      prop('Kiểm tra micro',310,85,'mute','Tắt rồi. Lúc nãy em còn định nói “chúc ngủ ngon” với cái micro theo thói quen.',
        'Câu ấy em cứ để dành. Khi nào mình gác máy, chị muốn được nghe.'),
    ],[
      prop('Mở ô',47,138,'rain','Chị ngồi dịch vào nhé. Mưa tạt ướt một bên vai chị rồi.',
        'Em cũng ướt kìa. Đưa cán ô cho chị, lần này mình cầm ở giữa.'),
      talk('Chị còn hơi lúng túng, Ellie. Mình ngồi thế này thêm một chút được không?',
        ['Đưa tay cho chị','Được chứ. Em đặt tay ở đây nhé. Khi nào muốn, chị cứ nắm lấy.','Chị muốn ngay bây giờ. Cảm ơn em đã để chị tự nói ra.'],
        ['Nghe mưa cùng nhau','Ừm. Mình nghe mưa một lát đi. Em hứa sẽ không cố chọc chị cười đâu.','Em cứ là em thôi. Lúc buồn chị vẫn thích nghe em cười mà.']),
      prop('Rót thêm trà',290,98,'steam','Chén của chị nguội mất rồi. Em thay trà mới nhé?',
        'Cho chị thêm một ít nước nóng thôi. Vẫn còn thơm mùi vỏ quýt em vừa thả vào.'),
    ],[
      prop('Gõ thử bát sứ',132,94,'notes','Ting! Chị nghe xem, chiếc bát này có hát đúng tông không?',
        'Hơi cao một chút. Nếu sáng nào em cũng gõ thế để gọi chị dậy, chắc chị sẽ quen nhanh thôi.'),
      talk('Sao em cứ quay chiếc bát ấy mãi thế?',
        ['Khoe hình vẽ','Em tìm mặt đẹp nhất để quay về phía chị. Còn em thì góc nào cũng đẹp rồi ♪','Quả thật là một quyết định khó. Chị chọn góc em vừa cười.'],
        ['Đo bằng tay','Em thử xem tay chị ôm chiếc bát này có vừa không. Mùa đông ăn súp phải ấm cả hai tay chứ.','Cho chị mượn tay em thử trước nhé. Ừ, vừa vặn lắm.']),
      prop('Nếm bánh ở quầy bên',277,90,'steam','Em xin được hai miếng bánh ăn thử. Chị muốn vị mật ong hay vị quế?',
        'Mỗi thứ một nửa. Em đã nhìn miếng quế ba lần mà vẫn chưa nỡ bỏ miếng mật ong xuống.'),
    ],[
      prop('Đánh dấu ngày rảnh',86,81,'calendar','Một chấm hồng nghĩa là em bận. Hai chấm hồng nghĩa là em cực kỳ bận. Chị đoán ba chấm là gì?',
        'Là ngày chị phải giấu điện thoại của cả hai đứa và đưa em đi ăn kem. Chị nhớ mà.'),
      talk('Nếu chỉ có một buổi sáng được ở nhà cùng nhau, em muốn làm gì?',
        ['Ngủ nướng','Em sẽ dậy thật sớm, tắt báo thức rồi chui lại vào lòng chị.','Chị vẫn thắc mắc sao dạo này đồng hồ toàn reo bên gối em.'],
        ['Song tấu','Em đánh tay trái, chị đánh tay phải. Nếu em sai nhịp thì sao?','Thì chị theo em. Ở nhà, chị có quyền thiên vị người chơi cùng mình.']),
      prop('Thử một hợp âm',279,108,'notes','Người ta vẫn bảo tay em hợp gõ bàn phím hơn. Chị nghe thử xem?',
        'Bàn phím nào cũng vậy, em có thói quen gõ thêm ba tiếng cuối. Chị thuộc cả tiếng em kết thúc buổi phát rồi.'),
    ],[
      prop('Nhìn xuống mặt hồ',129,116,'water','Mặt hồ tối thế này mà em vẫn nhận ra hai đứa. Tóc em dễ tìm ghê nhỉ?',
        'Chị thì nhìn xem người nào đang nghiêng về phía người kia. Hóa ra cả hai đều thế.'),
      talk('Tay em lạnh quá, Ellie. Chị ủ cho nhé?',
        ['Giấu tay vào túi áo','Trong túi áo chị còn chỗ cho tay em không?','Chị chuyển cả chùm chìa khóa sang túi bên kia từ lúc thấy em xoa tay rồi.'],
        ['Xin một điều ước','Chị thổi vào tay em một cái đi. Em nghe nói như thế sẽ gặp may cả năm đấy.','Thế thì đến lượt chị. Có một chuyện chị rất mong sẽ thành sự thật đêm nay.']),
      prop('Ước bên đèn bến',282,122,'light','Nếu ngọn đèn này tắt trước khi em ước xong thì làm sao?',
        'Thì mình đi đến ngọn tiếp theo. Chị có cả đêm để đi với em.'),
    ],[
      prop('Ngắm hoa ngoài hiên',105,93,'petals','Em tính hái một bông mang theo ngày mai. Nhưng sáng ra nhìn chậu trống chắc em buồn mất.',
        'Vậy để nó ở nhà chờ mình. Ngày mai về, hai đứa sẽ kể cho nó nghe buổi lễ.'),
      talk('Mai phải dậy sớm mà em vẫn chưa buồn ngủ à?',
        ['Tập gọi nhau','Em muốn thử gọi một lần trước khi ngủ. Vợ ơi…','Chị đây. Ôi, Ellie, em phải cho chị tập trả lời thêm vài lần nữa.'],
        ['Xin một bài ru','Một bài thôi nhé. Hát nhỏ đến mức em phải ghé sát mới nghe được ấy.','Lại gần thêm chút nữa. Đúng rồi. Bài này chỉ có một chỗ ngồi thôi.']),
      prop('Chạm tách trà',290,98,'steam','Nâng tách mừng đêm cuối cùng làm hôn thê nhé, Eden?',
        'Mừng em đã ngỏ lời. Và mừng chị đã kịp nói đồng ý trước khi bật khóc.'),
    ],[
      prop('Chỉnh hoa trên vòm',133,100,'petals','Bông này hơi nghiêng. Hình như nó cũng muốn ghé vào ảnh cùng mọi người.',
        'Cứ để thế đi em. Hôm đầu tiên chị cài hoa cho em cũng lệch đúng một chút như vậy.'),
      talk('Giữa chừng này người, em vừa lén gọi chị là gì thế?',
        ['Gọi lại thật khẽ','Vợ yêu của em. Lần này nghe rõ chưa ạ?','Rõ lắm. Chị chỉ muốn nghe em gọi thêm một lần thôi, vợ yêu của chị.'],
        ['Mời chị khiêu vũ','Em hỏi cô dâu xinh đẹp nhất hôm nay có dành điệu đầu cho em không?','Chị nhận lời từ điệu đầu cho đến lúc em cởi giày và đứng lên mũi chân chị.']),
      prop('Buộc dải lụa',267,100,'heart','Đầu ruy băng này cứ tuột mãi. Chị giữ một đầu cho em buộc nơ nhé.',
        'Như thế này à? Chị vẫn thích những việc bé xíu mà em nhất định phải làm cùng chị.'),
    ],
  ];
  // Keep pointer targets in the same 400 × 225 coordinates as the pixel art.
  function targets(part, actor, line, place) {
    const people = part === 9 ? {right:200,edenFoot:149} :
      window.pixelScene.anchors(place, actor.x, actor.y, line.close);
    const phone = place === 'stream';
    return chapters[part].map((item,i) => i === 1 ?
      {...item,x:phone ? people.left : people.right,y:(phone ? people.foot : people.edenFoot)-32} : item);
  }

  function paint(g, time, {x,y,effect}, part) {
    const t=time/1000;
    const cream='#fff1c4', gold='#ffc065', ink='#592a4e', pink='#ff81a7';
    const dot=(c,a,b,w=1,h=1)=>{
      g.fillStyle=c; g.fillRect(Math.round(x+a),Math.round(y+b),w,h);
    };
    const bob=Math.round(Math.sin(t*3)*2);
    const heart=(a,b)=>{
      for(const [dx,dy,w] of [[-4,0,3],[1,0,3],[-5,1,10],[-5,2,10],[-4,3,8],[-3,4,6],[-2,5,4],[-1,6,2]]){
        dot(ink,a+dx-1,b+dy-1,w+2,3);
      }
      dot(pink,a-4,b,3);dot(pink,a+1,b,3);
      for(let i=0;i<6;i++)dot(pink,a-Math.min(5,6-i),b+i+1,2*Math.min(5,6-i));
      dot(cream,a-3,b+1,2,2);
    };
    g.save();
    if(effect==='notes'){
      for(let i=0;i<3;i++){
        const a=-12+i*11, b=-16-((t*9+i*7)%21);
        dot(ink,a-1,b-6,6,10);dot(gold,a,b,4,3);dot(cream,a+3,b-5,1,6);dot(cream,a+3,b-5,4,2);
        if(part===2||part===6)dot(gold,a+1,1,2,5);
      }
    }else if(effect==='water'){
      for(let i=0;i<4;i++){
        const r=3+(i*5+t*9)%20;
        dot(cream,-r,6+i*2,5);dot('#ffcedd',r-4,6+i*2,4);
      }
      heart(0,bob-25);
    }else if(effect==='steam'){
      for(let i=0;i<3;i++)for(let j=0;j<16;j++)
        dot('#fff4dfcc',i*6-6+Math.sin(j*.45+t*3+i)*1.5,-9-j*1.5,2,1);
    }else if(effect==='light'){
      for(let i=0;i<16;i++){
        const a=Math.cos(i*7+t)*17, b=Math.sin(i*7+t)*13;
        dot(gold,a,b,2,2); dot(cream,a+1,b);
      }
    }else if(effect==='screen'){
      for(let i=0;i<3;i++)heart(i*10-10,-7-(i*9+t*9)%25);
    }else if(effect==='mute'){
      dot(ink,-7,-5,15,10);dot('#eb5668',-5,-3,11,6);dot(cream,-3,-1,7,2);
    }else if(effect==='calendar'){
      heart(0,0);
    }else if(effect==='fruit'){
      dot(ink,-7,-23+bob,15,12);dot('#ff974a',-6,-22+bob,13,10);
      dot('#83c377',1,-25+bob,6,3);dot(cream,-4,-21+bob,4,2);
    }else if(effect==='rain'){
      for(let i=0;i<7;i++){
        const w=6+Math.round(15*Math.sqrt(i/6));
        dot(ink,-w-1,-32+i*2,2*w+3,4);
        dot('#de5989',-w,-31+i*2,2*w+1,2);
        dot('#ffd2c9',-w/2,-31+i*2,w,2);
      }
      dot(ink,0,-18,2,17);dot(cream,-1,-33,3,3);
    }else if(effect==='petals'){
      for(let i=0;i<12;i++){
        const a=Math.sin(i*5+t)*16,b=(i*7+t*13)%34-19;
        dot(i%2?cream:pink,a,b,4,2);dot('#e96b90',a+1,b+2,2);
      }
    }else heart(0,bob-(part===9?47:45));
    g.restore();
  }
  return {chapters,targets,paint};
})();
