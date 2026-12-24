# Hẹn Em Dưới Vòm Hoa

[Chơi trên web](https://elysiaedenstory.dpdns.org/) · [Tải mã nguồn ZIP](https://github.com/Tomoe888/hen-em-duoi-vom-hoa/archive/refs/heads/main.zip) · Tiếng Việt / English

<p align="center">
  <img src="docs/Elysia.png" width="108" alt="Elysia">
  <img src="docs/Eden.png" width="108" alt="Eden">
</p>

Mười tấm phim kể mười chương tình yêu của Elysia và Eden. Từ chiếc máy ảnh ở chợ đồ cũ đến bức hình cưới có đủ 13 Anh Kiệt, mỗi chương để lại một tấm ảnh pixel trong nhật ký. Bảy lựa chọn thay đổi các chi tiết được nhắc lại về sau.

## Chạy trong VS Code trên Windows

1. Giải nén nếu dùng bản ZIP. Mở thư mục có tệp README này và thư mục `.vscode` trong VS Code.
2. Nhấn **F5** để chạy **Chơi Hẹn Em Dưới Vòm Hoa**. Trình duyệt mặc định sẽ mở [bản chính](http://127.0.0.1:4173/). Có thể mở cùng địa chỉ trong Chrome.
3. Khi sửa nội dung, lưu tệp và nhấn **Ctrl + R** trong Chrome. Dừng máy chủ bằng **Shift + F5** tại VS Code.

Bản này dùng Node tích hợp trong VS Code desktop. Chữ, hình và nhạc đều chạy cục bộ.

## Chạy bằng Node.js trên Windows, macOS hoặc Linux

Giải nén và mở terminal ở thư mục chứa `package.json`. Với Node.js 22.2 trở lên, bạn có thể chạy ngay lệnh sau mà không cần cài thư viện.

```sh
node scripts/dev.mjs
```

Mở [http://127.0.0.1:4173/](http://127.0.0.1:4173/) để chơi và nhấn **Ctrl + C** trong terminal để dừng. Bản cục bộ lưu riêng trên trình duyệt. Để tiếp tục từ bản web, hãy chuyển mã trong **Cài đặt → Bản lưu**.

## Cập nhật website từ GitHub

Mỗi lần đẩy mã hoặc gộp thay đổi vào nhánh `main` của `Tomoe888/hen-em-duoi-vom-hoa`, [Publish game](https://github.com/Tomoe888/hen-em-duoi-vom-hoa/actions/workflows/publish.yml) sẽ kiểm tra truyện, bản dịch và các tệp game. Khi hoàn tất, tải lại [trang chơi](https://elysiaedenstory.dpdns.org/). Các nhánh thử và bản fork không phát hành lên tên miền này.

Nếu hai người đẩy mã gần nhau, GitHub xếp các lượt chạy vào hàng chờ. Lượt đang chạy tiếp tục đến khi xong. Khi máy chủ phát hiện hai lượt cùng ghi, quy trình sẽ thử lại tối đa ba lần và giữ nguyên bản có số lượt cao hơn. Người đang chơi vẫn đọc được phiên bản đã mở, kể cả khi xem ảnh nhân vật hoặc xuất GIF sau khi bản mới lên web.

Khi kho lưu trữ tạm thời mất kết nối, trang có thể mở bản dự phòng với bộ tệp đi kèm. Hãy tải lại sau khi kết nối phục hồi để nhận bản mới nhất.

1. Trước khi sửa, chọn **Pull** trong VS Code. Sau khi sửa trong `web/`, chạy thử bằng F5, rồi **Commit** và **Push**. Nếu hai người đang sửa cùng một tệp, hãy dùng nhánh riêng và mở pull request.
2. Xem hai bước **check** và **publish** trong Actions. Nếu kiểm thử hoặc tải tệp thất bại trước khi chuyển phiên bản, trang vẫn phục vụ bản trước. Có thể chạy lại tác vụ lỗi mạng bằng **Re-run failed jobs**. Nếu muốn hoàn tác thay đổi đã lên web, tạo commit **Revert** trên `main`.
3. Đối chiếu trường `sha` ở [bản đang chạy](https://elysiaedenstory.dpdns.org/api/release) với commit trên GitHub. Nếu bước kiểm tra sau khi phát hành gặp lỗi, hãy xem mã này trước khi chạy lại.

Quy trình tự cập nhật nội dung, hình ảnh, âm thanh và mã phía trình duyệt trong `web/` theo các định dạng ở `scripts/types.mjs`. Dùng tên tệp không dấu, không có khoảng trắng, tối đa 8 MB mỗi tệp. Tài khoản, API nhật ký, cơ sở dữ liệu và mã máy chủ trong `worker/` vẫn do chủ trang triển khai riêng trên Sites. Chỉ cấp quyền đẩy lên `main` cho người bạn tin tưởng vì mã web chạy trong trình duyệt người chơi.

GitHub cấp chứng thực OIDC ngắn hạn cho mỗi lần phát hành. Máy chủ kiểm tra kho, nhánh, quy trình, mã commit và nội dung gửi lên trước khi đổi bản đang chạy. Không cần lưu khóa triển khai trong kho. Khi đổi tên kho, miền hoặc tệp quy trình, cần cập nhật cấu hình đồng bộ trên cả GitHub và Sites.

## Điều khiển

- Nhấn **F**, **Enter** hoặc **phím cách** để đọc tiếp. Khi có lựa chọn, bấm **1** hoặc **2**, hoặc chọn trực tiếp câu trả lời.
- Dùng **W A S D** hoặc các phím mũi tên để đổi vị trí Elysia từng bước trước buổi lễ. Mỗi lần bấm di chuyển một bước. Toàn bộ cảnh và nhân vật trong game hiển thị tĩnh.
- Nhấn **J** hoặc bấm biểu tượng quyển sổ ở góc trên bên phải để mở **Nhật ký**. Nhấn **J**, **Esc**, nút đóng hoặc bấm ngoài sổ để đóng. Khi đọc lại, chọn **Về hiện tại** trong sổ hoặc nhấn **Esc** để trở lại câu đang chơi.
- Mở **Cài đặt** bằng bánh răng hoặc nhấn **Esc** khi đang chơi. Bạn có thể bật nhạc piano, vào toàn màn hình, xem hướng dẫn trong **Điều khiển** và quản lý bản lưu.
- Trong lễ cưới, dùng các phím di chuyển để chuyển khách mời hoặc chọn **Nhật ký → Lời chúc**. Nhấn **F** để quay về lời thoại của hai cô dâu.
- Cuối truyện, chọn **Lưu ảnh cưới** để tải PNG hoặc **Lưu ảnh cưới GIF** để tải ảnh động lặp lại. GIF giữ màu hoa đã chọn và luôn có chuyển động, khi mở tệp đã tải bên ngoài trò chơi. Trình duyệt tạo ảnh ngay trên máy.

## Tiến trình

Kịch bản mới dùng mã HEVH2 và ô lưu riêng trên máy lẫn tài khoản. Mã HEVH1 thuộc kịch bản trước và không được nhập vào truyện mới.

Game tự lưu từng câu và các lựa chọn trong IndexedDB của trình duyệt. Trở lại đúng địa chỉ và hồ sơ Chrome đã dùng để chơi tiếp. Trong **Cài đặt → Bản lưu**, bạn có thể sao chép mã tiến trình và nhập trên trình duyệt khác. Hãy giữ mã trước khi chơi lại nếu muốn quay về nhánh cũ.

Vị trí đứng của Elysia và Eden được lưu riêng trên trình duyệt theo câu thoại và lựa chọn hiện tại. Khi mở lại cùng địa chỉ bằng cùng hồ sơ và tài khoản, cả hai đứng tại chỗ đã dừng. Di chuyển khi đọc lại nhật ký không đổi vị trí của lượt chơi chính. Mã chuyển máy và đồng bộ tài khoản chỉ mang theo tiến trình câu chuyện.

[Bản thử cục bộ](http://127.0.0.1:4173/?thu=1) có ô lưu phụ riêng để kiểm tra kịch bản. Cờ này chỉ có tác dụng ở localhost. Đăng nhập và đồng bộ chỉ hoạt động khi máy chủ có dịch vụ tài khoản tương thích.

## Hình pixel của 13 Anh Kiệt

Trong **Nhật ký → Gặp 13 Anh Kiệt**, chọn tên hoặc dùng mũi tên trái và phải để xem ảnh tham chiếu bên cạnh hình pixel. Bấm **Lưới pixel** để xem bảng ô màu. Bấm lên hình để phóng to theo điểm chọn.

- **Tải lưới PNG** lưu mẫu có trục tọa độ, mã ô và bảng màu. Mỗi số đi kèm một màu HEX và số ô sử dụng. Số thứ tự chỉ áp dụng trong mẫu đang xem, không phải mã hạt của một hãng cụ thể.
- **Tải hình PNG** lưu nhân vật nền trong suốt, không kèm lưới hay số.
- Để xuất cả 26 ảnh, dùng **Terminal → Run Task → Hẹn Em Dưới Vòm Hoa • Xuất 13 mẫu pixel** hoặc chạy `node scripts/export-pixels.mjs` với Node.js 22.2 trở lên. Hai thư mục kết quả nằm trong `dist/pixel-templates`.

## Chỉnh sửa và đóng góp

Bạn có thể tải về và chỉnh sửa mã nguồn của dự án. Để gửi thay đổi, chọn **Fork** trên GitHub, sửa trong một nhánh của bản sao, chạy `npm test` rồi mở **Pull request** về nhánh `main`. Đừng đưa mã lưu cá nhân vào báo cáo lỗi.

- [Ghi chú lời thoại](GHI-CHU-LOI-THOAI.md) và [hướng dẫn hình ảnh](STYLE-GUIDE.md) mô tả cách chỉnh truyện và nhân vật.
- `web/story.js` chứa mười chương, lựa chọn, lời chúc và quy tắc mã lưu. `web/film.js` vẽ các tấm ảnh. `web/game.js` xử lý tương tác và đọc lại.
- Chọn **Terminal → Run Task → Hẹn Em Dưới Vòm Hoa • Kiểm tra mọi lựa chọn** hoặc chạy `node scripts/check-story.mjs`.
- Sửa bản dịch trong [web/english.js](web/english.js) khi đổi lời thoại tiếng Việt. Chạy `node scripts/check-language.mjs` để kiểm tra bản dịch.
- `node scripts/build.mjs` tạo tệp `dist/server/index.js` trên máy. Phần đồng bộ trong `worker/` cần cơ sở dữ liệu và máy chủ xác thực đáng tin cậy tự đặt các tiêu đề nhận diện người chơi. Không mở trực tiếp API này ra Internet khi chưa có lớp xác thực. Cấu hình triển khai riêng và dữ liệu người chơi không đi kèm mã nguồn.

Đây là tác phẩm của người hâm mộ, kể một câu chuyện hư cấu trong bối cảnh hiện đại. Nhân vật và hình tham chiếu của Honkai Impact 3rd thuộc các chủ sở hữu tương ứng. Phông chữ có giấy phép riêng cho [Lora](web/fonts/lora/LICENSE) và [Nunito](web/fonts/nunito/LICENSE).
