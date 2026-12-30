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
      title: 'Món quà đã được mở ra trước đó', place: 'market', location: 'Tại chợ đồ cũ', time: 'Một sáng đẹp trời vào tháng Tư',
      lines: [
        note('Ở một góc tại sạp của hàng của Pardofelis, một phần giấy gói hé ra, để lộ lấy chiếc máy ảnh và một tấm thiệp “Mười tấm phim đặc biệt và một bí mật bất ngờ”.'),
        ellie('Eden yêu dấu của em ơi, tên của em xuất hiện dưới đáy máy này. Liệu em có được giảm giá vì sự đặc biệt này không nhỉ? ♪'),
        note('“Ấy, chị Ellie! Chị Eden nhờ em gói quà cho chị mà! Ít nhất thì hãy đợi em buộc nốt cái nơ rồi hẵng lấy ra chứ!”', { by: 'Pardofelis' }),
        eden('Được rồi, Pardo. Em cứ tính hết toàn bộ chi phí thêm cho chị là được. Chị cũng muốn thấy vẻ mặt của Ellie khi mở quà lắm rồi.'),
        ellie('Nhưng mà nếu là quà sinh nhật lúc này thì còn sớm quá… Hay chị định tặng em nhân dịp hai đứa mình hẹn hò lần đầu đấy?'),
        eden('Thật ra thì lúc nào mà chị chẳng muốn tặng cho em chứ không nhất thiết là phải ngày đặc biệt nào đâu nhỉ. Nhân tiện thì, Elysia, liệu em có muốn cùng chị đi đến một vài nơi đặc biệt vào chiều nay không? Chỉ hai đứa mình thôi.'),
        ellie('Ôi, lúc nào chị cũng hiểu em nhất mà~ Đã muốn cho chị hồi hộp thêm một chút nữa cơ. Nhưng mà trước khi mình bắt đầu buổi hẹn thì... Mình chụp một tấm trước khi em được đón nhận nhiều sự bất ngờ hơn hơn từ nhị nữa đi!'),
        eden('Khoan Ellie, ở đây có vài bông hoa rất đẹp. Chị nghĩ là nó sẽ rất hợp với em. Ở đây có hai loại, em thích bông nào?', { choices: ['Hoa hồng phấn', 'Hoa trắng ngà'] }),
        ellie(([white]) => white ? 'Trắng ngà nhé. Trông em rất dễ thương đúng không. Và cúi xuống nào, em cũng muốn cho chị một bông nữa. Như thế ai nhìn cũng biết mình là một đôi rất xinh đẹp.' : 'Hồng phấn đi ạ. Đúng là cô gái xinh đẹp phải đi với bông hoa thật xinh đẹp. Đúng rồi, chị lại gần đây một chút nà. Đấy cùng màu với em luôn rồi nhé♪', close),
        note('Elysia nâng nhẹ chiếc máy ảnh vừa đúng tầm. Tách! Tấm ảnh đầu tiên có hai vầng trán tựa vào nhau, một bông hoa và ngón trỏ của nàng.', photo),
        eden('Nhìn hai vầng trán tựa vào nhau là biết lúc ấy đẹp đến thế nào.'),
        ellie('Vậy ảnh chị giữ, còn bí mật trên thiệp thì chia cho em được chưa nào?'),
        eden('Dọc đường chị cứ tập hỏi “Chị hẹn em nhé?” Vậy mà trông thấy em, chị lại hỏi… “Em ăn quýt không?”', heart),
      ],
    },
    {
      title: 'Cô gái trong khung ngắm', place: 'lake', location: 'Bến thuyền', time: 'Chiều hôm ấy',
      lines: [
        note('Một chiếc thuyền nữa rời bến. Cứ mỗi lần Eden đưa máy lên, Elysia lại kịp đổi sang một dáng mới.'),
        ellie('Chống cằm như này nhé? Hay em ngoảnh lại qua vai, giống chị trên bìa đĩa ấy? Em tập trước gương rồi đấy.'),
        eden('Mười bảy lần rồi đấy, Ellie. Giá mà em cười với chị nhiều bằng một nửa số lần em cười với ống kính.'),
        ellie('Lên sóng quen rồi mà. Thế chị bỏ máy xuống xem… Nụ cười này, chị có thấy khác không?'),
        eden('Có. Giống hệt lúc em thấy chú vịt con chui vào giày bác lái thuyền. Chị thích nhất lúc em cười quên cả máy ảnh.'),
        ellie('Trời ơi, lúc ấy em cười hở cả lợi! Nếu chụp được, chị hứa chỉ hai đứa mình xem thôi nhé?'),
        eden('Chị hứa. Cả mười tấm nhé. Muốn khoe với ai, mình hỏi nhau trước.'),
        ellie('Kể cả tấm tiếp theo nhé. Đưa tay cho em nào, em muốn chụp…', { choices: ['Bóng hai đứa dưới hồ', 'Hai bàn tay đan nhau'] }),
        note(([,hands]) => hands ? 'Eden luồn từng ngón tay qua tay nàng. Elysia lấy nét ba lần mới thôi run.' : 'Một con sóng lăn tăn kéo hai chiếc bóng lại gần. Dưới mặt nước, họ vừa hôn nhau.', photo),
        eden(([,hands]) => hands ? 'Ellie, ảnh lên màu rồi. Thuyền cũng sắp đi rồi. Còn tay chị thì…?' : 'Xem kìa, hai cô gái dưới mặt hồ đã hôn nhau rồi. Chúng mình còn đang mải lấy nét.'),
        ellie(([,hands]) => hands ? 'Cho em giữ đến buổi hẹn sau nhé? Chị cứ chọn ngày đi. Em thì chẳng vội buông đâu ♪' : 'Vậy chị nghiêng má sang đây một chút. Em không chịu thua chính mình đâu nhé ♪', close),
        note('Elysia kiễng chân hôn má Eden. Tiếng còi vang lên. Cả hai cùng nhìn chuyến thuyền cuối rời bến, chẳng ai gọi với theo.', heart),
      ],
    },
    {
      title: 'Mặt sau đĩa hát', place: 'studio', location: 'Phòng thu của Eden', time: 'Sáu tuần sau',
      lines: [
        note('Eden mở chiếc hộp đựng đĩa bạch kim. Bên trong, dưới lớp nhung, là tấm ảnh chụp hai vầng trán.'),
        ellie('Ôi chao. Em vừa hạ bệ cả đĩa bạch kim của chị bằng một tấm ảnh chụp hụt à?'),
        eden('Đĩa thì chị treo ngoài phòng khách rồi. Còn tấm này… chị thích mở ra xem trước khi đàn.'),
        ellie('Thế mà hôm qua có bạn vào kênh em hỏi “Chị Eden ở ngoài trông có khó gần lắm không?”'),
        eden('Chị có được biết em trả lời thế nào không?'),
        ellie('Em bảo “Đợi chị đến gần thêm chút nữa rồi chị kể”. Vậy… Chị cho em ngồi chung ghế nhé? ♪'),
        note('Eden nhích sang một bên, nhường cho Elysia nửa chiếc ghế đàn. Trên giá nhạc, ô nhịp cuối còn bỏ trống.', close),
        eden('Chị viết lúc chờ em tắt sóng. Vừa đến đây thì nghe tiếng em gõ cửa. Em kết bài với chị nhé?', { choices: ['Thêm một nốt trầm', 'Để em ngân theo'] }),
        note(([, ,voice]) => voice ? 'Elysia ngân nga. Lúc nàng hụt hơi, Eden nhẹ nhàng đàn tiếp đúng cao độ ấy.' : 'Elysia với qua người Eden, nhấn phím trầm nhất. Tiếng đàn rung dưới hai lòng bàn tay.', close),
        ellie('Eden này… Chị cũng nhìn những người ngồi đàn cùng chị như thế à?'),
        eden('Chỉ mình em thôi. Chị đang lấy can đảm đấy, Ellie. Lần tới có người hỏi, chị được giới thiệu em là người yêu chị chứ?'),
        ellie('Dạ được. Nào, mời nghệ sĩ Eden thử một lần xem. Khán giả ngồi hàng đầu đang hồi hộp lắm rồi.'),
        eden('Thưa quý vị, đây là Elysia, người yêu tôi. Và nếu em chịu nhích sang một chút… chị xin lại vạt váy của chị.', heart),
        note('Máy hẹn giờ chớp sáng. Trong tấm thứ ba, Eden đang ôm Elysia, cả hai cười đến chảy nước mắt. Chiếc hộp đĩa vẫn mở.', photo),
      ],
    },
    {
      title: 'Một góc màn hình', place: 'stream', location: 'Góc phát của Elysia', time: 'Tối ra mắt đĩa',
      lines: [
        note('Căn phòng bỗng yên ắng. Chỉ còn đèn báo trên chiếc micro nhấp nháy, và lời chúc mừng Eden chạy kín màn hình.'),
        note('Kết thúc buổi phát, Elysia chụp lại góc bàn phủ đầy hoa giấy. Tấm thứ tư còn đang lên màu thì điện thoại rung.', { photo: true }),
        ellie('Eden ơi! Chị có xem không? Đoạn cuối em hát theo chị, lạc cả giọng mà cả phòng chat vẫn…'),
        eden('Ellie, em mở lại đoạn cuối giúp chị nhé. Nhìn góc bên trái màn hình, chỗ chiếc đĩa ấy.'),
        note('Trong mặt kính chiếc đĩa mới, tấm ảnh thứ ba hiện rõ. Một bình luận hỏi có phải nghệ sĩ Eden đang ôm cô không.'),
        ellie('Ôi… Em để ảnh sau máy quay rồi mà. Em quên mất mặt kính. Đợi em chút… Rồi, em ẩn bản phát lại rồi.'),
        eden('Cảm ơn em. Chị vừa bước ra khỏi hậu trường, đã có người chìa điện thoại hỏi bao giờ hai đứa mình công bố chuyện hẹn hò.'),
        ellie('Em xin lỗi. Mình đã hứa cả hai cùng đồng ý mới cho ai xem, vậy mà… Chị có ngại vì đó là em không?'),
        eden('Chưa bao giờ, Ellie. Chị chỉ tiếc… Chị đã phải kể với mẹ qua điện thoại, ngay giữa hành lang đông người.'),
        note('Elysia gỡ một mẩu hoa giấy trên tóc. Đầu dây bên kia, có người gọi tên Eden. Chị khẽ xin họ đợi một lát.'),
        ellie('Chị muốn đưa em về ăn tối rồi tự tay kéo ghế cho em cạnh bác. Chị kể với em rồi mà…'),
        eden('Ừ. Chị vẫn muốn bữa cơm ấy. Nhưng tối nay chị đang buồn, nói gì cũng vụng. Sáng mai chị sang nhé?'),
        ellie('Vâng. Để mai mình nói tiếp. Chị về đến nhà thì nhắn em một tiếng nhé. Em đợi.'),
      ],
    },
    {
      title: 'Điều em chưa hỏi', place: 'porch', location: 'Hiên nhà Elysia', time: 'Sáng mưa',
      lines: [
        note('Eden đến với một hộp bánh méo góc. Trời mưa khá lâu rồi mà cả hai vẫn ngồi ở hai đầu bậc thềm.'),
        ellie('Đêm qua em viết ba trang liền để giải thích với mọi người. Viết xong mới nhớ… em chưa hỏi chị lấy một câu.'),
        eden('Chị đây rồi. Có cả bánh nữa. Dọc đường chị ôm cái hộp hơi chặt… Em hỏi đi.'),
        ellie('Eden, chị muốn mình làm gì với bản ghi tối qua? Em nghĩ ra hai cách, chị nghe thử nhé?', { choices: ['Cùng chị cắt đoạn đó', 'Giữ riêng cả buổi phát'] }),
        eden(([, , ,keep]) => keep ? 'Mình giữ riêng nhé. Cho chị xin một bản với. Em giới thiệu đĩa của chị còn hay hơn cả hãng đĩa ấy.' : 'Cắt đoạn mặt kính thôi em. Xem lại với chị một lượt rồi hẵng đăng. Đoạn em hát lạc giọng phải giữ nguyên.'),
        ellie('Dạ. Eden này… yêu chị rồi em cứ muốn khoe khắp nơi. Có lúc nào chị thấy em ồn ào quá không?'),
        eden('Ellie à, chị vừa nhắc tên em, mẹ đã hỏi ngay “Cái cô cứ gọi điện đến là con cười tít mắt ấy hả?”'),
        ellie('Khoan, bác biết em từ trước rồi ạ? Từ bao giờ thế?'),
        eden('Từ bữa chị mở cho mẹ xem bảy đoạn em nhại giọng chị trên sóng. Liền một mạch. Chị cũng thích khoe em lắm, Ellie à.'),
        note('Eden nhích lại gần. Elysia tựa đầu lên vai chị, khẽ kéo vạt áo để hai người cùng tránh chỗ mưa hắt.', close),
        ellie('Vậy… mình chụp cái hộp méo này gửi bác nhé? Em muốn tự giới thiệu một lần cho đàng hoàng.'),
        note('Eden gật đầu. Tách! Mặt sau tấm thứ năm, Elysia viết “Cháu là người hay làm chị ấy cười ạ. Chủ nhật cháu qua phụ bếp nhé?”', photo),
        eden('Chủ nhật đến sớm nhé. Mẹ sẽ bắt em nhặt rau, rồi kể hết chuyện xấu hồi bé của chị cho em nghe.', heart),
      ],
    },
    {
      title: 'Hai chiếc bát lẻ', place: 'market', location: 'Quầy gốm', time: 'Sau những bữa cơm Chủ nhật',
      lines: [
        note('Nửa năm sau, Elysia đã biết chỗ mẹ Eden cất tạp dề. Còn Eden biết nhà Elysia chỉ có một chiếc bát ăn mì.'),
        eden(([, , ,keep]) => keep ? 'Hôm qua chị xem lại buổi phát mình giữ riêng. Cuối buổi em mời cả nghìn người qua ăn mì. Em định chia bát thế nào?' : 'Mẹ xem lại buổi phát mình đã cắt rồi. Nghe em mời cả nhà qua ăn mì, mẹ dặn chị mang bát theo.'),
        ellie('Thảo nào… Nhưng Eden ơi, chị định mua cả bộ hai mươi tư món thật à? Em phải ngủ ở đâu để nhường chỗ cho nó đây?'),
        eden('Chị cũng định mua một chiếc thôi. Rồi cô chủ bảo nếu lấy cả bộ thì được khắc tên hai đứa cạnh nhau.'),
        ellie('À, ra là chị thích cái chữ “và” ở giữa. Elysia và Eden… Ừm, nghe thích thật ♪'),
        note('Dưới cùng kệ có hai chiếc bát bán lẻ. Một chiếc vẽ con mèo ngủ, chiếc kia vẽ một con cá đang bơi.'),
        eden('Ellie, hai chiếc này đi cùng nhau thì đẹp đấy. Em chọn trước đi.', { choices: ['Mèo ngủ cuộn tròn', 'Cá bơi ngược dòng'] }),
        ellie(([, , , ,fish]) => fish ? 'Em lấy bát cá. Lúc chị ăn hết mì, con mèo tỉnh dậy sẽ ngó sang bát em. Giống hệt chị mỗi lần em gọi thêm há cảo ấy.' : 'Em lấy bát mèo. Chị nhớ để bát cá sát bên nhé. Nửa đêm em mà nhớ chị, em chỉ việc lăn qua thôi.'),
        eden('Hay là mình cho chúng ở chung một cái tủ đi? Chị muốn sáng nào cũng được ăn cùng em, kể cả sáng thứ Hai.'),
        ellie('Sáng thứ Hai… Eden, chị đang rủ em dọn về ở chung đấy à? Giữa quầy bán bát thế này ấy ạ?'),
        eden('Ừ. Chị định chờ đến bữa tối. Nhưng cứ nghĩ đến cảnh lát nữa phải chia mỗi người một chiếc, chị lại tiếc.'),
        ellie('Vậy gói chung nhé. Mai mình đi xem nhà đi, chị. Em muốn ở chỗ mà đang lên sóng vẫn thấy chị mở cửa về.', heart),
        note('Tấm thứ sáu chụp hai chiếc bát. Khi ảnh hiện rõ, họ mới thấy phía sau có cô chủ quầy đang giơ cả hai ngón cái.', photo),
      ],
    },
    {
      title: 'Ngày trống trên lịch', place: 'studio', location: 'Phòng đàn trong nhà mới', time: 'Mùa đông đầu tiên',
      lines: [
        note(([, , , ,fish]) => fish ? 'Trong chiếc bát cá trên đàn có thư mời Eden biểu diễn đêm giao thừa. Ngày ấy trên lịch đã có hai trái tim hồng.' : 'Dưới chiếc bát mèo trên đàn là thư mời Eden biểu diễn đêm giao thừa. Ngày ấy trên lịch đã có hai trái tim hồng.'),
        ellie('Giao thừa là tròn năm năm em lên sóng. Vị khách mời bí mật của em ơi, chị định trốn đấy à?'),
        eden('Chị nào dám. Nhưng chị đợi nhà hát này mười năm rồi. Chị gọt bút chì ba lần mà chưa trả lời được chữ nào.'),
        ellie('Em nói “Chị cứ đi đi, em không sao” thì nghe có giống một cô bạn gái hiểu chuyện không?'),
        eden('Giống lắm. Nhưng chị muốn hỏi cô bạn gái đêm nào cũng áp hai bàn chân lạnh ngắt vào chân chị cơ. Cô ấy muốn gì?'),
        ellie('Cô ấy hơi tủi một tẹo. Mà cô ấy cũng muốn ngồi hàng đầu lắm. Muốn thấy mặt chị lúc cả nhà hát đứng dậy vỗ tay.'),
        eden('Thế thì cho chị ngồi đây với em một tẹo đã. Rồi mình tính xem làm sao để chị được dự cả buổi kỷ niệm của em nhé?'),
        ellie('Em phát buổi sáng cũng được. Khổ nỗi khách mời của em mười giờ mới chịu mở mắt.'),
        eden('Sáu giờ chị dậy. Nhắm mắt chị cũng đàn được. Còn em lật sang tháng sau đi, chị muốn xin em một ngày.'),
        note('Eden khoanh tròn ngày mồng hai. Elysia vẽ lên đó hai người quấn chăn, rồi chụp tấm thứ bảy trước khi mực kịp khô.', photo),
        ellie('Để em đọc lịch nhé. Sáng ôm, trưa ôm, chiều họp tổng kết việc ôm. Tối chị còn sức không đấy?'),
        eden('Nghệ sĩ nghiêm túc nào cũng phải tổng duyệt trước. Em lại đây.', heart),
      ],
    },
    {
      title: 'Đếm ngược từ mười', place: 'proposal', location: 'Bến thuyền lên đèn', time: 'Đêm giao thừa',
      lines: [
        note('Sau buổi diễn, Eden vẫn mặc đồ sân khấu ra bến. Elysia đặt máy ảnh lên lan can, hướng về phía hồ. Còn ba tấm phim.'),
        eden('Sáng nay chị đàn sai một nốt trên sóng của em. Tối nay thì không. Chị cứ nhìn hàng ghế đầu mà đàn.'),
        ellie('Cô ngồi giữa ấy ạ? Nghe đâu cô ấy vỗ đến đỏ cả hai tay rồi. Chị xoa giúp cô ấy một chút đi.'),
        note('Eden nâng hai tay nàng lên môi. Trong lòng bàn tay trái của Elysia có một chiếc chìa khóa nhỏ.', close),
        eden('Chìa này đâu phải chìa nhà mình. Em thuê hẳn một căn nữa để cất váy rồi à?'),
        ellie('Suỵt, để em lấy ra đã nào. Hộp đàn hồi bé của em đấy. Thứ gì quý nhất em đều giấu ở đây. Chị mở đi.'),
        note('Nắp hộp bật lên. Giữa hai hàng phím gỗ có một chiếc nhẫn. Ngoài hồ, mọi người bắt đầu đếm ngược.'),
        ellie('Em tập trước gương cả tháng mà giờ quên sạch rồi. Chị có nghe tim em đập không? Eden ơi…', { choices: ['Quỳ xuống cầu hôn', 'Ghé sát tai chị'] }),
        ellie(([, , , , ,whisper]) => whisper ? 'Ngoài kia đông quá. Câu này em muốn thì thầm cho một mình chị nghe thôi. Eden, chị lấy em nhé?' : 'Ấy, đừng đỡ em dậy. Em cố ý quỳ mà… Eden, em muốn cả đời này được về nhà cùng chị. Chị lấy em nhé?', close),
        eden('Chị đồng ý. Ellie, nhìn chị này… Chị muốn làm vợ em.'),
        ellie('Em nghe rồi… Em chỉ muốn nghe thêm lần nữa thôi. Ơ, sao chị cũng khóc?', heart),
        note('Eden với tay bấm hẹn giờ rồi ôm chặt Elysia. Tấm thứ tám chẳng thấy pháo hoa đâu, chỉ thấy hai người vùi mặt vào vai nhau.', photo),
        eden('Ừ, chị lấy em. Mình đừng về vội nhé. Chị muốn đứng đây thêm một lát, làm hôn thê của em.'),
      ],
    },
    {
      title: 'Ghế dành cho người chụp', place: 'porch', location: 'Hiên nhà mới', time: 'Đêm trước lễ cưới',
      lines: [
        note('Mưa lất phất trên mái hiên. Elysia xếp mười ba chiếc kẹp gỗ quanh sơ đồ chỗ ngồi. Cứ xếp xong lại thừa một chiếc.'),
        ellie('Eden, nhìn này. Vill-V gạch tên mình đi rồi viết “Bận chụp ảnh”. Ai cho chị ấy trốn khỏi ảnh cưới của em thế?'),
        eden('Chị đã để dành cho cô ấy một ghế cạnh bàn bánh. Từ chỗ đặt máy chạy tới đó mất bao lâu nhỉ?'),
        ellie('A, để em gọi hỏi chính chủ. Chị giả vờ như mình chưa biết chuyện cái ghế nhé ♪'),
        note('Điện thoại bật loa ngoài. Từ đầu dây bên kia vọng ra tiếng bánh răng lạch cạch.'),
        note('“Kính thưa hai cô dâu! Trước khi tôi trình diễn tính năng mới của nút hẹn giờ màu đồng, xin đừng…”', { by: 'Vill-V' }),
        ellie('…Ấn hai lần ạ? Ui, nó đếm to quá! Vill-V, chị nghe thấy qua điện thoại luôn phải không?'),
        eden('Mười giây, Vill-V. Nghe rõ đến thế thì cô cứ chạy theo tiếng đếm nhé. Ghế của cô ở ngay cạnh bánh cưới.'),
        note('Hai người giơ sơ đồ lên vừa kịp lúc. Trong tấm thứ chín, cả mười ba chiếc kẹp đã có chỗ. Tên Vill-V còn ướt mực tím.', photo),
        ellie('Còn đúng một tấm, Eden ạ. Lỡ ngày mai em nhắm mắt ngay lúc máy chụp thì sao?'),
        eden('Chị sẽ ghé tai em hỏi xem em vừa ước gì. Tối qua em cũng nhắm mắt ước một điều, lúc tưởng chị ngủ rồi ấy.'),
        ellie('Chị nghe cả câu “Sáng nào mở mắt ra mình cũng muốn thấy Eden” rồi à? Nghe lén thì phải giúp em thực hiện đấy.', heart),
        eden(([, , , , ,whisper]) => whisper ? 'Sáng mai em cứ nhắm mắt thêm chút nữa. Chị sẽ thì thầm câu trả lời bên tai em, như em đã làm ở bến thuyền.' : 'Sáng mai em mở mắt ra là thấy chị ngay. Tới lượt chị quỳ xuống mang giày cho cô gái đã cầu hôn chị bên hồ rồi.'),
      ],
    },
    {
      title: 'Hẹn em dưới vòm hoa', place: 'wedding', location: 'Lễ cưới bên hồ', time: 'Ngày thành hôn',
      lines: [
        note(([white]) => white ? 'Mưa đã tạnh. Griseo cài bông hoa trắng ngà lên tóc Elysia, giống hệt bông hoa trên tấm ảnh đầu tiên.' : 'Mưa đã tạnh. Griseo cài bông hoa hồng phấn lên tóc Elysia, giống hệt bông hoa trên tấm ảnh đầu tiên.'),
        note('Hàng ghế đầu, mẹ Eden giơ tấm ảnh hộp bánh méo góc lên vẫy. Elysia mấp máy hai tiếng “Mẹ ơi” rồi vẫy lại.'),
        note('Hua đỡ tà váy. Sakura gài chiếc kẹp cuối cùng lên khăn voan. Su đặt hộp đàn gỗ vào tay Kevin.'),
        note('“Nhẫn đây. Tôi đã tập mở hộp rồi. Hai người cứ từ từ. Hôm nay chẳng ai phải đếm ngược cả.”', { by: 'Kevin' }),
        ellie('Cảm ơn anh, Kevin. Eden ơi, em cứ tìm chị ở hàng ghế đầu. Quên mất người em muốn khoe váy nhất lại đang nắm tay em.'),
        eden('Chị ngắm từ lúc em bước ra rồi. Đẹp đến nỗi… Em cầm tay chị chặt thêm chút nữa được không? Chị hơi run.'),
        ellie(([,hands]) => hands ? 'Đây, ngón tay út của chị phải móc vào tay em thế này. Y như tấm thứ hai nhé. Hồi ấy người run là em.' : 'Được chứ. Chị nhìn mặt hồ kìa. Hôm nay hai cô gái dưới ấy phải đợi chúng mình hôn trước rồi ♪', close),
        eden('Ellie, mai này dù thuộc từng cái nhíu mày của em, chị vẫn sẽ hỏi “Em muốn gì?” Và chị sẽ đợi em nói hết.'),
        ellie('Vậy thì, trước mặt những người em yêu nhất, em hứa với chị…', { choices: ['Nói thật lòng với chị', 'Hẹn hò khi đã bạc tóc'] }),
        ellie(([, , , , , ,dates]) => dates ? 'Đến khi tóc hai đứa bạc hết, em vẫn sẽ rủ chị đi hẹn hò. Em sẽ ôm hoa đứng trước cửa phòng đàn, đợi chị đánh xong bài.' : 'Em sẽ nói thật lòng, kể cả khi em chỉ muốn cười cho qua. Như bây giờ này… Em hồi hộp quá. Em muốn chị hôn em.'),
        note('Aponia khẽ gật đầu. Hai chiếc nhẫn vừa khít. Pardo vội đưa khăn tay cho Kalpas, dù anh quả quyết chỉ là bụi hoa.', { ring: true }),
        eden('Chị đã đợi cả buổi sáng để được nói câu này. Lại đây, cho chị hôn em nào, vợ của chị.'),
        note('Dưới vòm hoa, Eden cúi xuống. Elysia kiễng chân đón lấy nụ hôn. Mười một người bạn cùng reo vang.', { kiss: true }),
        note(([, ,voice]) => voice ? 'Khi bến hồ lên đèn, Kosma thổi khúc nhạc của Eden. Elysia nhận ra ngay câu ngân của mình ở cuối bài.' : 'Khi bến hồ lên đèn, Kosma thổi khúc nhạc của Eden. Đến nốt trầm cuối bài, Mobius gõ một cái lên thành ly.', { party: true }),
        note('Vill-V chỉnh máy lần cuối rồi ra hiệu cho mọi người ngồi sát lại. Elysia khẽ kéo tay áo Eden.'),
        ellie('Tấm này em muốn để trong album ở nhà. Còn chị, chị muốn khoe với ai trước? Lần này em nhớ hỏi rồi đấy.'),
        eden('Với cô gái đã lấy ngón tay che mất ống kính hôm ấy. À, chị còn một câu muốn hỏi cô ấy nữa… Mai chị hẹn em nhé?'),
        ellie('Dạ! …Lại nhận lời nhanh quá rồi. Mai chị nhớ mang quýt nhé, vợ yêu ♪'),
        note('Vill-V bấm hẹn giờ. Chín giây để chạy về ghế, một giây để sửa mũ. Tách! Tấm phim cuối vừa đủ chỗ cho cả mười ba người.', { photo: true }),
        note('Elysia ký lên ảnh cưới rồi đưa bút cho Eden. Chị thêm một chữ “và”, ký sát bên em, kéo nét cuối thành hình trái tim.', { end: true }),
      ],
    },
  ];

  const wishes = {
    Kevin: 'Hộp nhẫn mở được rồi. Hai người cười gì thế? …Ừ. Tôi cũng mừng. Chúc hai người bình an.',
    Aponia: 'Lúc hai con cúi đầu, ta nghe cả hai cùng khẽ nói “Cảm ơn”. Mong hai con còn nghe được lời ấy của nhau mỗi ngày.',
    'Vill-V': 'Chín giây! Lần tới tôi sẽ làm cái ghế tự chạy đến đón tôi. Nào, hai cô dâu ký tên lên bản thiết kế đầu tiên nhé?',
    Kalpas: 'Bụi hoa bay vào mắt! Cất cái khăn đi. …Hai đứa ăn gì chưa? Ta để riêng hai phần trong bếp. Ăn lúc còn nóng đấy.',
    Su: 'Ngày trước tôi thường phải nhắc Eden ăn đúng bữa. Giờ cứ đến trưa, tôi lại nhận được ảnh một con mèo và một con cá.',
    Sakura: 'Ellie, đưa tay đây. Chị khâu túi ở mép trong váy, vừa khít tấm ảnh đấy. Giờ em ôm Eden bằng cả hai tay được rồi.',
    Kosma: '…Lúc hai người nhảy, tôi chơi chậm lại một chút. Nếu muốn nhảy thêm, lần này tôi có thể chơi chậm hơn nữa.',
    Mobius: 'Lắc nữa là hỏng ảnh đấy, Elysia. Đưa đây. …Tôi sẽ gọi cô ngay khi lên màu. Cứ đi nhảy với Eden đi.',
    Griseo: 'Em pha được màu mắt chị Eden rồi. Nhưng cứ nhìn sang chị Elysia là mắt chị ấy lại sáng thêm. Em phải thêm chút vàng nữa.',
    Hua: 'Lúc em đỡ váy hụt một bước, cả hai chị đều đi chậm lại. Em nghĩ… em cũng muốn có người cùng bước với mình như thế.',
    Pardofelis: 'Lần này chị Ellie phải chờ em buộc nơ xong đấy! Mười tấm phim mới tinh, em tặng. Cho em với Can xí tấm đầu nha?',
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
