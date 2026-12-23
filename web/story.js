// Hẹn Em Dưới Vòm Hoa • Mười tấm phim
window.romance = (() => {
  const ellie = (text, extra) => ({ speaker: 'Elysia', text, ...extra });
  const eden = (text, extra) => ({ speaker: 'Eden', text, ...extra });
  const note = (text, extra) => ({ speaker: '', text, ...extra });
  const close = { close: true };
  const heart = { close: true, heart: true };
  const photo = { close: true, photo: true };
  const scenes = [
    {
      title: 'Món quà bóc sớm', place: 'market', location: 'Chợ đồ cũ', time: 'Một sáng tháng tư',
      lines: [
        note('Trên sạp hàng của Pardofelis có một chiếc máy ảnh lấy liền. Tấm biển bên cạnh viết “Tặng kèm mười tấm phim và một bí mật”.'),
        ellie('Eden ơi, chị nhìn xem. Cái máy này có tên em khắc ở đáy đấy. Mà em sắp phải mua lại nó là sao nhỉ?'),
        note('“Oan cho em! Chị Eden gửi em gói quà. Em mới quay lưng một cái là chị đã tự bóc rồi!”', { by: 'Pardofelis' }),
        eden('Chị đã dặn em ấy đừng bày ra chỗ dễ thấy. Xem ra chị vẫn đánh giá thấp sức hấp dẫn của một món hời.'),
        ellie('Quà sinh nhật thì sớm quá. Hay là… quà kỷ niệm lần đầu chị hẹn em đi chơi riêng?'),
        eden('Nếu em gọi hôm nay là một buổi hẹn, chị sẽ rất vui.'),
        ellie('A, đến lượt em hết biết nói gì rồi. Hiếm lắm đấy nhé. Mình chụp lại làm bằng chứng đi!'),
        eden('Khoan đã. Chị muốn cài một bông hoa lên tóc em. Em thích bông nào?', { choices: ['Bông hồng phấn', 'Bông trắng ngà'] }),
        ellie(([white]) => white ? 'Trắng ngà nhé. Chị cúi xuống một chút, em cài cho chị một bông y hệt.' : 'Hồng phấn đi ạ. Ừm… giờ thì hai bên má chị cũng cùng màu rồi.', close),
        note('Elysia giơ máy. Tách! Tấm ảnh đầu tiên chỉ có hai vầng trán, một bông hoa và ngón trỏ của nàng.', photo),
        eden('Cho chị giữ tấm này. Em vừa nhận lời hẹn hò với chị đúng lúc bấm máy.'),
        ellie('Thế bí mật tặng kèm là gì ạ?'),
        eden('Là chị đã mong hôm nay tới nhanh đến mức lên dây đàn hai lần từ sáng sớm.', heart),
      ],
    },
    {
      title: 'Cô gái trong khung ngắm', place: 'lake', location: 'Bến thuyền', time: 'Chiều hôm ấy',
      lines: [
        note('Đến chuyến thuyền cuối, Eden vẫn chưa chụp được tấm nào. Mỗi lần chị đưa máy lên, Elysia lại đổi dáng.'),
        ellie('Kiểu chống cằm này được không? Hay em quay lưng rồi ngoảnh lại, giống bìa đĩa lần trước của chị ấy?'),
        eden('Từ lúc xuống bến, em đã cười với ống kính mười bảy lần. Chị hơi ghen với nó rồi.'),
        ellie('Thói quen nghề nghiệp của một cô nàng streamer thôi mà. Nào, chị muốn em cười với chị thế nào?'),
        eden('Chị thích vẻ mặt em lúc thấy con vịt con chui vào giày chú lái thuyền.'),
        ellie('Lúc ấy em há miệng to lắm đấy! Chị mà chụp được thì phải hứa chỉ cho mình em xem thôi.'),
        eden('Hứa. Mỗi tấm ảnh trong chiếc máy này, muốn cho ai xem thì hai đứa mình cùng đồng ý.'),
        ellie('Còn tấm thứ hai, em muốn chụp…', { choices: ['Bóng hai đứa dưới hồ', 'Hai bàn tay đan nhau'] }),
        note(([,hands]) => hands ? 'Eden luồn từng ngón tay qua tay nàng. Elysia lấy nét ba lần mới thôi run.' : 'Một con sóng lăn tăn kéo hai chiếc bóng lại gần. Dưới mặt nước, họ vừa hôn nhau.', photo),
        eden(([,hands]) => hands ? 'Máy nhả ảnh rồi, Ellie. Em còn định giữ tay chị đến bao giờ?' : 'Hai cô gái dưới kia bạo dạn hơn chúng mình nhiều nhỉ?'),
        ellie(([,hands]) => hands ? 'Đến lần hẹn sau. Nếu chị bận thì em đành đi theo chị vậy ♪' : 'Thế chị có muốn em đuổi kịp họ không?', close),
        note('Tiếng còi tàu vang lên. Khi Elysia vừa hôn xong má Eden, chuyến cuối đã rời bến.', heart),
      ],
    },
    {
      title: 'Mặt sau đĩa hát', place: 'studio', location: 'Phòng thu của Eden', time: 'Sáu tuần sau',
      lines: [
        note('Eden mở chiếc hộp đựng đĩa bạch kim. Bên trong, dưới lớp nhung, là tấm ảnh chụp hai vầng trán.'),
        ellie('Ôi, em vừa hạ bệ cả album bán chạy nhất năm cơ à?'),
        eden('Chiếc đĩa đang ở chỗ người quản lý. Còn chiếc hộp này, chị có thể mở ra mỗi ngày.'),
        ellie('Thế mà trên sóng hôm qua, có bạn hỏi em chị Eden ngoài đời có lạnh lùng lắm không.'),
        eden('Em trả lời sao?'),
        ellie('Em bảo phải hỏi lại sau. Em còn cần gần gũi chị ấy nhiều, nhiều hơn nữa mới dám kết luận.'),
        note('Eden kéo ghế mời nàng ngồi. Trên giá nhạc là một khúc dạo đầu có hai cách kết.', close),
        eden('Chị viết lúc chờ em kết thúc buổi phát. Em chọn giúp chị đoạn cuối nhé?', { choices: ['Thêm một nốt trầm', 'Để em ngân theo'] }),
        note(([, ,voice]) => voice ? 'Elysia ngân nga. Lúc nàng hụt hơi, Eden nhẹ nhàng đàn tiếp đúng cao độ ấy.' : 'Elysia với qua người Eden, nhấn phím trầm nhất. Tiếng đàn rung dưới hai lòng bàn tay.', close),
        ellie('Chị thường nhìn người hát cùng mình như thế này à?'),
        eden('Chị đang lấy can đảm để hỏi một chuyện có phần đường đột. Elysia, chị có thể giới thiệu em là người yêu chị được không?'),
        ellie('Dạ được. Chị thử đi. Khán giả đầu tiên đang hồi hộp lắm đây.'),
        eden('Xin trân trọng giới thiệu người yêu tôi. Cô ấy đang ngồi lên một góc váy của tôi.', heart),
        note('Tấm thứ ba đặt hẹn giờ. Hai người đang cười đến chảy nước mắt, phía sau là nắp hộp đĩa còn mở.', photo),
      ],
    },
    {
      title: 'Một góc màn hình', place: 'stream', location: 'Góc phát của Elysia', time: 'Tối ra mắt đĩa',
      lines: [
        note('Căn phòng bỗng yên ắng. Chỉ còn đèn báo trên chiếc micro nhấp nháy, và lời chúc mừng Eden chạy kín màn hình.'),
        note('Kết thúc buổi phát, Elysia chụp lại góc bàn phủ đầy hoa giấy. Tấm thứ tư còn đang lên màu thì điện thoại rung.', { photo: true }),
        ellie('Eden, chị nghe thấy mọi người hát theo lúc nãy không? Đến đoạn cuối cả phòng chat toàn là…'),
        eden('Ellie, em xem giúp chị góc trái màn hình lúc phát lại được không?'),
        note('Trong mặt kính chiếc đĩa mới, tấm ảnh thứ ba hiện rõ. Một bình luận hỏi có phải nghệ sĩ Eden đang ôm cô không.'),
        ellie('Ôi. Em cất ảnh trong kệ phía sau máy quay mà. Em quên mất mặt kính. Để em ẩn bản phát lại ngay.'),
        eden('Cảm ơn em. Chị vừa xuống xe, đã có người đưa điện thoại đến hỏi ngày mai hai đứa mình định công bố chuyện gì.'),
        ellie('Em xin lỗi. Lúc họ hỏi, chị có… thấy khó xử vì người trong ảnh là em không?'),
        eden('Điều làm chị buồn là chị đã phải kể chuyện mình yêu nhau với mẹ qua điện thoại, giữa một hành lang đông người.'),
        note('Elysia đưa tay gỡ những mẩu giấy màu còn vướng trên tóc. Bên kia, tiếng cửa xe khép lại.'),
        ellie('Chị từng bảo muốn dẫn em về ăn tối với bác. Em nhớ rồi.'),
        eden('Chị vẫn muốn thế. Chỉ là tối nay chị chưa biết nói sao cho em hiểu hết. Sáng mai mình gặp nhau nhé?'),
        ellie('Vâng. Em sẽ để điện thoại ở trong nhà. Chị cứ nói chậm thôi, em nghe mà.'),
      ],
    },
    {
      title: 'Điều em chưa hỏi', place: 'porch', location: 'Hiên nhà Elysia', time: 'Sáng mưa',
      lines: [
        note('Eden đến với một hộp bánh méo góc. Trời mưa khá lâu rồi mà cả hai vẫn ngồi ở hai đầu bậc thềm.'),
        ellie('Tối qua em viết mấy trang liền để giải thích với mọi người. Đọc lại mới thấy em vẫn chưa hỏi chị một câu.'),
        eden('Ừm. Chị đang nghe đây.'),
        ellie('Chị muốn em làm gì với đoạn ghi hình ấy?', { choices: ['Cùng chị cắt đoạn đó', 'Giữ riêng cả buổi phát'] }),
        eden(([, , ,keep]) => keep ? 'Nếu em bằng lòng giữ riêng, cho chị xin một bản nhé. Chị thích nghe em giới thiệu đĩa của chị lắm.' : 'Mình cắt cảnh mặt kính nhé. Đoạn còn lại, chị muốn được ngồi xem một lần cùng em trước khi đăng.'),
        ellie('Được ạ. Còn một chuyện nữa… Em hơi sợ. Từ lúc quen chị, em cứ muốn khoe với cả thế giới. Có khi nào chị thấy em phiền không?'),
        eden('Ellie, hôm qua mẹ hỏi chị đúng một câu. “Con bé hay làm con cười trong điện thoại ấy hả?”'),
        ellie('Bác biết em từ bao giờ thế?'),
        eden('Từ khi chị gửi cho mẹ bảy đoạn em tập bắt chước giọng chị, trong cùng một bữa ăn. Chị cũng mắc tật hay khoe.'),
        note('Eden nhích lại gần. Elysia tựa đầu lên vai chị, khẽ kéo vạt áo để hai người cùng tránh chỗ mưa hắt.', close),
        ellie('Mình chụp hộp bánh này gửi bác nhé? Cho em viết thêm một dòng với.'),
        note('Mặt sau tấm thứ năm, Elysia viết “Cháu là người hay làm chị ấy cười ạ. Chủ nhật này cháu qua phụ bếp được không?”', photo),
        eden('Mẹ sẽ cất cả mẩu giấy gói bánh mất. Chị biết tính mẹ mà.', heart),
      ],
    },
    {
      title: 'Hai chiếc bát lẻ', place: 'market', location: 'Quầy gốm', time: 'Sau những bữa cơm Chủ nhật',
      lines: [
        note('Nửa năm sau, Elysia đã biết chỗ mẹ Eden cất tạp dề. Còn Eden biết nhà Elysia chỉ có một chiếc bát ăn mì.'),
        eden(([, , ,keep]) => keep ? 'Sáng nay chị mở lại buổi phát em giữ riêng cho chị. Nghe tiếng em lục tủ tìm bát, chị mới nhớ mình còn thiếu một thứ.' : 'Mẹ xem buổi phát mình đã cắt đến lần thứ tư rồi. Mẹ bảo cả nhà có thể ăn mì ở chỗ em nếu chị chịu đi mua thêm bát.'),
        ellie('Chị định mua cả bộ hai mươi tư món thật à? Tủ bếp của em sẽ phải dọn ra ngoài ở đấy.'),
        eden('Chị chỉ vào hỏi mua một chiếc. Rồi cô chủ bảo nếu mua cả bộ, mình sẽ được khắc tên lên từng món.'),
        ellie('Thế thì để em khắc cho. Tên em ngắn lắm, vừa đúng một chiếc bát của chị ♪'),
        note('Dưới cùng kệ có hai chiếc bát bán lẻ. Một chiếc vẽ con mèo ngủ, chiếc kia vẽ một con cá đang bơi.'),
        eden('Nếu mua cả hai, em muốn giữ chiếc nào?', { choices: ['Mèo ngủ cuộn tròn', 'Cá bơi ngược dòng'] }),
        ellie(([, , , ,fish]) => fish ? 'Em làm cá nhé. Lúc ăn hết mì, con mèo bên bát chị sẽ nhìn em thèm thuồng.' : 'Mèo cho em. Chị nhớ đặt bát cá ở gần gần, kẻo đêm đến em lại phải mò sang tìm.'),
        eden('Hay là từ tháng sau, hai chiếc bát cứ ở cạnh nhau luôn?'),
        ellie('Eden… chị đang hỏi em chuyện dọn về sống chung bằng hai chiếc bát đấy à?'),
        eden('Chị đã đi xem một căn có phòng cách âm cho em. Nhưng nếu em thích căn bếp nhỏ ấy, chị vẫn còn cách kê vừa đàn.'),
        ellie('Mình đi xem nhà cùng nhau nhé. Em muốn chọn chỗ mà ngồi từ bàn máy tính vẫn nhìn thấy chị khi mở cửa.', heart),
        note('Tấm thứ sáu chụp hai chiếc bát. Khi ảnh hiện rõ, họ mới thấy phía sau có cô chủ quầy đang giơ cả hai ngón cái.', photo),
      ],
    },
    {
      title: 'Ngày trống trên lịch', place: 'studio', location: 'Phòng đàn trong nhà mới', time: 'Mùa đông đầu tiên',
      lines: [
        note(([, , , ,fish]) => fish ? 'Trong chiếc bát cá trên đàn có thư mời Eden biểu diễn đêm giao thừa. Ngày ấy trên lịch đã có hai trái tim hồng.' : 'Dưới chiếc bát mèo trên đàn là thư mời Eden biểu diễn đêm giao thừa. Ngày ấy trên lịch đã có hai trái tim hồng.'),
        ellie('Ngày em tròn năm năm lên sóng. Chị hứa sẽ làm khách mời bí mật của em, nhớ không?'),
        eden('Chị nhớ. Chị cũng đã chờ mười năm để được chơi ở nhà hát này. Chị cứ cầm bút lên rồi lại đặt xuống.'),
        ellie('Nếu em nói chị cứ đi đi, có phải em sẽ là một cô bạn gái rất hiểu chuyện không?'),
        eden('Có lẽ vậy. Nhưng chị muốn biết cô bạn gái của chị thật lòng muốn gì hơn.'),
        ellie('Em muốn ngồi dưới hàng ghế đầu. Em muốn thấy mặt chị khi nghe khán giả vỗ tay ở nơi chị mơ tới từ nhỏ.'),
        eden('Còn buổi kỷ niệm của em thì sao?'),
        ellie('Em phát vào buổi sáng được mà. Khó ở chỗ… nghệ sĩ khách mời của em thường ngủ đến mười giờ.'),
        eden('Chị sẽ dậy từ sáu giờ. Có điều chị muốn dành riêng cho mình một ngày nữa. Em mở lịch tháng tới đi.'),
        note('Eden khoanh tròn ngày mồng hai. Elysia vẽ lên đó hai người quấn chăn, rồi chụp tấm thứ bảy trước khi mực kịp khô.', photo),
        ellie('Lịch trình dày đặc quá. Sáng ôm nhau, trưa ôm nhau. Tối chị còn đủ sức không?'),
        eden('Chị có thể tập trước từ bây giờ, nếu em sẵn lòng.', heart),
      ],
    },
    {
      title: 'Đếm ngược từ mười', place: 'proposal', location: 'Bến thuyền lên đèn', time: 'Đêm giao thừa',
      lines: [
        note('Sau buổi diễn, Eden vẫn mặc đồ sân khấu ra bến thuyền. Trong túi áo Elysia, chiếc máy ảnh chỉ còn ba tấm phim.'),
        eden('Sáng nay chị đàn sai một nốt trước bao nhiêu người xem. Tối nay vừa bước ra sân khấu, chị lại tìm đúng một người.'),
        ellie('Cô gái ngồi hàng đầu ấy hả? Cô ấy đã vỗ tay đến đỏ cả tay rồi. Chị xoa giúp cô ấy đi.'),
        note('Eden nâng hai tay nàng lên môi. Trong lòng bàn tay trái của Elysia có một chiếc chìa khóa nhỏ.', close),
        eden('Chìa khóa nhà mình đâu có bé thế này.'),
        ellie('Chìa hộp đàn đồ chơi của em hồi nhỏ. Em vẫn giấu những thứ quý nhất trong ấy. Chị mở thử nhé?'),
        note('Nắp hộp bật lên. Giữa hai hàng phím gỗ có một chiếc nhẫn. Ngoài hồ, mọi người bắt đầu đếm ngược.'),
        ellie('Ôi, em tập bao nhiêu lần rồi mà đến đây tim cứ đập loạn lên. Eden ơi…', { choices: ['Quỳ xuống cầu hôn', 'Ghé sát tai chị'] }),
        ellie(([, , , , ,whisper]) => whisper ? 'Em nói nhỏ thôi, để đầu năm này chị là người đầu tiên được nghe. Chị làm vợ em nhé?' : 'Đứng trên bậc này trông em vẫn xinh chứ? Vậy chị nhớ kỹ nhé. Đây là lúc em hỏi chị có muốn cưới em không.', close),
        eden('Có. Chị muốn làm vợ em. Ellie, em nhìn chị đi, chị nói có rồi mà.'),
        ellie('Em biết… Vậy sao chị cũng khóc theo em thế này?', heart),
        note('Tấm thứ tám chẳng có pháo hoa. Eden đã kéo Elysia vào lòng, để cả hai cùng giấu mặt trong vai người kia.', photo),
        eden('Mình ở đây thêm một lát đi. Chị muốn nhớ thật kỹ phút đầu tiên được làm hôn thê của em.'),
      ],
    },
    {
      title: 'Ghế dành cho người chụp', place: 'porch', location: 'Hiên nhà mới', time: 'Đêm trước lễ cưới',
      lines: [
        note('Mưa lất phất trên mái hiên. Elysia xếp mười ba chiếc kẹp gỗ quanh sơ đồ chỗ ngồi. Cứ xếp xong lại thừa một chiếc.'),
        ellie('Eden này, Vill-V đã tự gạch tên mình. Chị ấy bảo phải đứng sau máy ảnh suốt buổi.'),
        eden('Vậy mai ai sẽ ngồi nghe cô ấy kể chuyện cái máy ảnh này suýt nổ trong lần thử đầu tiên?'),
        ellie('Ơ, chị bỏ qua một chi tiết khá quan trọng lúc tặng quà cho em đấy.'),
        note('Điện thoại bật loa ngoài. Từ đầu dây bên kia vọng ra tiếng bánh răng lạch cạch.'),
        note('“Hai cô dâu thân mến, xin đừng thử cái nút màu đồng cho đến khi tôi nói xong!”', { by: 'Vill-V' }),
        ellie('Muộn rồi, Vill-V ơi. Nó đang kêu tích tắc đây này!'),
        eden('Mười giây hẹn giờ. Chị nghĩ chúng mình vừa tìm được cách mời người chụp ảnh vào khung rồi.'),
        note('Hai người giơ sơ đồ lên. Tấm thứ chín chụp đủ mười ba chiếc kẹp, chiếc cuối cùng ghi tên Vill-V bằng mực tím.', photo),
        ellie('Còn đúng một tấm. Ngày mai lỡ em nhắm mắt thì sao?'),
        eden('Thì chị sẽ biết em đang ước gì đó. Giống như đêm qua, khi em tưởng chị đã ngủ.'),
        ellie('Em đã ước sáng nào mở mắt ra cũng được thấy chị. Nghe lén rồi thì phải giúp em thực hiện đấy nhé.', heart),
        eden(([, , , , ,whisper]) => whisper ? 'Ngày mai, cho chị thì thầm câu trả lời vào tai em như lúc em cầu hôn nhé.' : 'Ngày mai, đến lượt chị quỳ xuống mang giày cho cô gái đã cầu hôn chị ở bến thuyền.'),
      ],
    },
    {
      title: 'Hẹn em dưới vòm hoa', place: 'wedding', location: 'Lễ cưới bên hồ', time: 'Ngày thành hôn',
      lines: [
        note(([white]) => white ? 'Mưa đã tạnh. Griseo cài bông hoa trắng ngà lên tóc Elysia, giống hệt bông hoa trên tấm ảnh đầu tiên.' : 'Mưa đã tạnh. Griseo cài bông hoa hồng phấn lên tóc Elysia, giống hệt bông hoa trên tấm ảnh đầu tiên.'),
        note('Hàng ghế đầu, mẹ Eden giơ tấm ảnh hộp bánh méo góc lên vẫy. Elysia mấp máy hai tiếng “Mẹ ơi” rồi vẫy lại.'),
        note('Hua đỡ tà váy. Sakura gài chiếc kẹp cuối cùng lên khăn voan. Su đặt hộp đàn gỗ vào tay Kevin.'),
        note('“Eden, Elysia. Tôi được giao giữ nhẫn. Còn phần tiếp theo, hai người đã dặn tôi phải nhường lời.”', { by: 'Kevin' }),
        ellie('Cảm ơn anh. Eden ơi, lúc bước đến đây em cứ tìm chị, rồi em nhớ ra… hôm nay mình được đi cạnh nhau từ đầu.'),
        eden('Chị cứ nghĩ mình sẽ quen với việc được em nắm tay rồi. Vậy mà em nhìn xem, tay chị đang run này.'),
        ellie(([,hands]) => hands ? 'Đưa em nào. Mấy ngón tay này em thuộc lòng từ tấm ảnh thứ hai rồi.' : 'Hai cô gái dưới mặt hồ hồi ấy mà thấy chúng mình bây giờ chắc sẽ ghen lắm.', close),
        eden('Elysia, chị muốn hứa với em một điều thật nhỏ. Dù đã sống bên em bao lâu, mỗi khi muốn biết em nghĩ gì, chị vẫn sẽ hỏi.'),
        ellie('Vậy lời hứa của em sẽ là…', { choices: ['Nói thật lòng với chị', 'Hẹn hò khi đã bạc tóc'] }),
        ellie(([, , , , , ,dates]) => dates ? 'Đến khi tóc hai đứa bạc hết, em vẫn sẽ rủ chị đi hẹn hò. Chị cứ việc đỏ mặt như hôm nay nhé.' : 'Em sẽ nói thật lòng với chị, cả những ngày em chẳng vui chút nào. Chẳng hạn bây giờ, em muốn hôn chị đến phát khóc rồi.'),
        note('Aponia khẽ gật đầu. Hai chiếc nhẫn vừa khít. Pardo vội đưa khăn tay cho Kalpas, dù anh quả quyết chỉ là bụi hoa.', { ring: true }),
        eden('Chị xin được hôn vợ mình trước khi em lại làm chị khóc thêm lần nữa.'),
        note('Dưới vòm hoa, Eden cúi xuống. Elysia kiễng chân đón lấy nụ hôn. Mười một người bạn cùng reo vang.', { kiss: true }),
        note(([, ,voice]) => voice ? 'Khi bến hồ lên đèn, Kosma thổi khúc nhạc của Eden. Elysia nhận ra ngay câu ngân của mình ở cuối bài.' : 'Khi bến hồ lên đèn, Kosma thổi khúc nhạc của Eden. Đến nốt trầm cuối bài, Mobius gõ một cái lên thành ly.', { party: true }),
        note('Vill-V bấm nút hẹn giờ, chạy ù về chiếc ghế trống. Mười giây vừa đủ cho mười ba người chen sát vào nhau.'),
        ellie('Eden, tấm cuối này em muốn giữ trong album ở nhà. Còn chị, chị có muốn khoe với ai không?'),
        eden('Chị muốn khoe với một người. Chính cô gái đã lấy ngón tay che mất ống kính vào buổi hẹn đầu tiên của chị.'),
        ellie('Vậy thì cười lên nào, vợ yêu. Lần này em bỏ tay ra rồi đấy ♪'),
        note('Tách! Trên tấm phim cuối, cả mười ba người đều có mặt. Eden đeo nhẫn, Elysia cầm hoa. Lần đầu tiên, cả hai cùng đứng trước ống kính với tư cách vợ của nhau.', { photo: true }),
        note('Dưới bức ảnh cưới, Elysia ký tên rồi đưa bút cho Eden. Chị viết tên mình sát bên, kéo nét cuối thành một trái tim ôm trọn hai cái tên.', { end: true }),
      ],
    },
  ];

  const wishes = {
    Kevin: 'Tôi đã tập mở cái hộp ấy cả tuần. May mà lúc cần, nó chịu mở. Chúc hai người một đời bình an.',
    Aponia: 'Mong hai con vẫn tìm thấy nhau dễ dàng như hôm nay, ngay cả trong những ngày lòng mình rối bời nhất.',
    'Vill-V': 'Kỷ lục mới! Chín giây chạy từ máy về ghế, còn hẳn một giây để tôi chỉnh mũ. Hai người giữ kỹ kiệt tác này nhé!',
    Kalpas: 'Khăn gì mà bé thế! …Bảo cô ấy đừng khóc nữa. Hai đứa mà đói thì xuống bếp, ta có để riêng đồ ăn rồi.',
    Su: 'Lúc còn bé, Eden thường tập đàn đến quên bữa. Giờ cứ đến bữa là cô ấy gửi tôi ảnh hai chiếc bát.',
    Sakura: 'Ellie, chị đã khâu một túi nhỏ bên trong váy. Đủ chỗ cho tấm ảnh cuối đấy. Cứ ôm Eden bằng cả hai tay nhé.',
    Kosma: '…Tôi đã học thuộc bài này. Có thể thổi lại một lần nữa, nếu hai người còn muốn nhảy.',
    Mobius: 'Đừng lắc tấm phim, Elysia. Lại đây, để tôi giữ cho. Hôm nay cô chỉ cần lo việc làm cô dâu thôi.',
    Griseo: 'Em định vẽ hoa trước. Nhưng chị Eden cứ nhìn chị Elysia, nên em vẽ mắt chị ấy trước. Chị xem này.',
    Hua: 'Em đếm nhầm bước lúc đỡ váy. Cảm ơn chị đã chờ em. Chúc hai chị lúc nào cũng biết chờ nhau như thế.',
    Pardofelis: 'Em giữ kín bí mật cái máy lâu ơi là lâu! Quà lần này là phim mới. Nhớ để dành một tấm cho em với Can nha!',
  };

  // The evening reception belongs to the last chapter, including during replay.
  const lines = scenes.flatMap((scene, part) => {
    let party = false;
    return scene.lines.map((line, offset) => {
      if (line.party) party = true;
      return { ...line, part, party, opening: offset === 0 };
    });
  });
  const start = () => ({ at: 0, answers: [] });
  function current(state) {
    const line = lines[state.at];
    return { ...line, text: typeof line.text === 'function' ? line.text(state.answers) : line.text };
  }
  function next(state, choice) {
    const line = lines[state.at];
    if (line.end || (line.choices ? ![0, 1].includes(choice) : choice !== undefined)) return state;
    return { at: state.at + 1, answers: line.choices ? [...state.answers, choice] : state.answers };
  }
  function encode(state) {
    return 'HEVH2-' + state.at + '-' + state.answers.join('');
  }
  function decode(code) {
    if (typeof code !== 'string') return null;
    const parts = /^HEVH2-(0|[1-9][0-9]{0,2})-([01]{0,7})$/.exec(code);
    if (!parts) return null;
    const at = Number(parts[1]);
    if (!lines[at] || lines.slice(0, at).filter(l => l.choices).length !== parts[2].length) return null;
    return { at, answers: Array.from(parts[2], Number) };
  }
  return { scenes, lines, wishes, start, current, next, encode, decode };
})();
