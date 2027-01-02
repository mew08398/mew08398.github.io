# Kết nối Mew

## Lịch VIP độc lập với ChatGPT

1. Mở [thiết lập hội viên](https://mew08398.github.io/hoi-vien-vip/#ket-noi), mở khóa như thường lệ và chờ lịch tải xong. Trong **Kết nối lịch tự động**, dán đường dẫn chia sẻ ứng dụng Meta AI ở ô B10 của tab Điều phối. Nếu sử dụng Apps Script, bỏ trống trường Google Sheet dành cho kết nối Google Cloud trực tiếp.
2. Bấm **Tạo mã kết nối**, sao chép và mở [GitHub Secrets](https://github.com/mew08398/mew08398.github.io/settings/secrets/actions/new). Tạo secret tên MEW_VIP_SETUP với mã vừa sao chép. Không dùng mật khẩu hội viên làm giá trị secret.
3. Vào [Lịch Mew VIP](https://github.com/mew08398/mew08398.github.io/actions/workflows/vip.yml), chọn **Run workflow** trên nhánh main. Mở lại VIP và xem **Nguồn và cập nhật** sau khi Pages hoàn tất. Giờ dự kiến mỗi ngày là 08:37 và 20:37 theo giờ Việt Nam.

Trình duyệt tạo cặp khóa riêng cho việc nhận lịch. Khóa bí mật được bọc ngay trên thiết bị bằng khóa của phiên hội viên. GitHub nhận được thông tin mã hóa và đường dẫn nguồn riêng. Không chuyển mật khẩu, bản ghi thô hoặc nhật ký cá nhân lên kho công khai. Giữ kín mã thiết lập. Khi đổi mật khẩu hoặc đổi liên kết Meta, tạo lại mã và thay giá trị trong Secrets.

Nếu Meta giữ bản chia sẻ cũ, hệ thống chỉ thấy phiên bản đã chia sẻ. Để đổi nguồn, cập nhật liên kết trong mã kết nối. Khi dùng bảng riêng, chọn Sẵn sàng để chủ động dùng bảng. Bản được duyệt sẽ được ưu tiên cho tới khi chuyển về Tạm dừng. Nếu Meta lỗi và không có bảng được duyệt hợp lệ thì giữ bản đã đăng. Khi số mục giảm hơn 25%, bản cũ hơn hoặc cùng mốc giờ nhưng khác nội dung, cần kiểm tra nguồn trước khi đăng. Hai tệp lịch tách biệt. Trình duyệt ưu tiên phiên bản mới hơn và giữ được lịch đồng bộ cũ. Lịch cá nhân không thay đổi.

## Google Analytics và bảng riêng

Nếu đã có cấu hình Google Cloud trực tiếp, xem README trong thư mục này. Có thể dùng Apps Script thay cho Google Cloud theo các bước dưới đây.

1. Từ Google Sheet riêng có hai tab Sự kiện và Điều phối, mở **Tiện ích mở rộng → Apps Script** trên máy tính. Tạo trong dự án riêng của bảng. Chép toàn bộ [Mew.gs](https://github.com/mew08398/mew08398.github.io/blob/main/tu-dong/Mew.gs) vào trình soạn thảo. Không thay ứng dụng báo cáo đang có.
2. Trong **Dịch vụ +**, thêm Google Analytics Data API (AnalyticsData). Chạy **caiDatMew** bằng tài khoản có quyền xem thuộc tính GA4 của Mew. Kiểm tra quyền Google trước khi cấp.
3. Chọn **Triển khai → Lần triển khai mới → Ứng dụng web**. Chọn chạy dưới tài khoản chủ bảng. GitHub cần gọi được ứng dụng không đăng nhập nên chọn quyền truy cập **Bất kỳ ai** cho ứng dụng có kiểm tra mã riêng. Bảng vẫn phải để riêng tư. Mã cho phép đọc thứ tự nhóm và lịch đã duyệt, chỉ cấp cho kho GitHub do chủ trang quản lý. Nếu không được phép triển khai ứng dụng theo cách này, dùng Google Cloud với quyền chỉ đọc.
4. Tải lại bảng. Chọn **Mew → Lấy mã Google**. Lưu mã vào [GitHub Actions Secrets](https://github.com/mew08398/mew08398.github.io/settings/secrets/actions/new) tên MEW_GOOGLE. Không dán mã vào ô trong bảng, tin nhắn, tệp trên GitHub hay mục Variables.
5. Chạy [Kiểm tra và làm mới Mew](https://github.com/mew08398/mew08398.github.io/actions/workflows/mew.yml). Mở bước nhận thứ tự để kiểm tra kết nối GA4. Hệ thống xếp nhóm theo lượt xem 28 ngày đã kết thúc. Khi bằng nhau, ưu tiên mức tăng trong 7 ngày so với 7 ngày trước. Không trả số lượt xem cá nhân.

**Cập nhật thủ công khi cần.** Đặt B9 của Điều phối ở Tạm dừng trước khi sửa. Kiểm tra ngày tháng, giờ giữ chỗ, tất cả ghi chú và tổng số. B2 ghi mốc phiên bản thực của dữ liệu kèm giờ, ví dụ 15:20 02/01/2027. B3 ghi số sự kiện. Đổi B9 sang Sẵn sàng sau khi rà soát. Tạm dừng chỉ dừng dùng bảng, không dừng lượt đọc Meta. Không thêm người có quyền sửa vào bảng vì người sửa cũng có thể chỉnh mã Apps Script gắn với bảng.

**Tạm ngừng.** Tắt workflow Lịch Mew VIP trong Actions, xóa secret tương ứng và lưu trữ phiên bản triển khai Apps Script nếu muốn thu hồi truy cập. Khi mã Google bị lộ, xóa thuộc tính MEW_SECRET trong dự án rồi chạy lại caiDatMew để tạo mã mới. Không đăng mã bí mật hoặc tệp lịch rõ ở bất cứ bước nào.
