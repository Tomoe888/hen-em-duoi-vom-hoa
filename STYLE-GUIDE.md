# Hình ảnh và âm thanh · Hẹn Em Dưới Vòm Hoa

## Sân khấu

Tranh gốc rộng 400 × 225 pixel. `web/viewport.js` giữ tỉ lệ các điểm ảnh và bố trí nhân vật phía trên khung thoại. `web/surround.js` vẽ thêm bầu trời, sàn và cây hoa khi khung hình rộng hoặc cao hơn cảnh gốc. Cảnh cưới giữ đủ chiều rộng để nhìn thấy cả 11 khách. Ảnh cưới tải về luôn lấy từ tranh gốc, không kèm giao diện.

- `web/lakeside.js` vẽ cùng bến hồ vào hoàng hôn và ban đêm.
- `web/scene.js` vẽ Elysia, Eden, chợ, phòng đàn, góc livestream và hiên nhà.
- `web/wedding.js` vẽ hai cô dâu và 11 khách. Thứ tự khách trong danh sách cũng là thứ tự chuyển người bằng bàn phím.
- `web/guests-top.js` và `web/guests-bottom.js` vẽ các lớp tóc, trang phục và phụ kiện riêng. Mục Gặp 13 Anh Kiệt dùng cùng hình pixel với sân khấu. Các tệp trong `web/art/portraits/` là 13 ảnh do người chơi cung cấp. Hàm `fitFace` trong `web/game.js` xác định vùng hiển thị trên từng ảnh.
- `web/pattern.js` lấy nhân vật pixel trong mục Gặp 13 Anh Kiệt, bỏ bóng bán trong suốt, thêm viền đen và lập bảng tối đa 18 màu cho mỗi nhân vật. Cả ảnh có mã màu và ảnh nền trong suốt dùng cùng sơ đồ ô.
- `web/music.js` dựng tiếng piano qua Web Audio. Chủ đề buổi hẹn đổi sang giọng thứ khi xa nhau rồi trở thành điệu valse trong lễ cưới.

## Chữ và màu

Lora cho tên truyện, tên người nói và tiêu đề. Nunito cho hội thoại, chỉ dẫn và nút bấm. Dùng bộ chữ tiếng Việt đi kèm trong `web/fonts` và giữ nguyên khoảng cách chữ. Chữ nghiêng dành cho lời kể. Tên và lời thoại căn cùng lề trái, không có ảnh bên cạnh. Ảnh kỷ niệm nằm trong nhật ký.

Giấy kem hòa với ánh đèn bến hồ. Màu hồng mâm xôi dành cho tên Elysia, nâu hổ phách dành cho Eden. Các hình thoi đánh dấu từng cảnh, hình thoi vàng viền đôi là vị trí đang đọc. Nút có viền và bóng để nổi bật trên nền tranh.

Khi kiểm tra màn hình hẹp, chú ý câu dài nhất, hai nút chọn lời thề, các nhãn địa điểm và nút đọc lại. Tùy chọn giảm chuyển động của hệ điều hành tắt hiệu ứng tự chạy.
