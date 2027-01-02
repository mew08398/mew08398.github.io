# Mew tự cập nhật

[Theo dõi hoặc chạy ngay trên GitHub](https://github.com/mew08398/mew08398.github.io/actions/workflows/mew.yml). Lịch dự kiến 08:17 và 20:17 giờ Việt Nam, có thể trễ khi GitHub bận. Không dùng ChatGPT, máy cá nhân, API trả phí hay mật khẩu hội viên.

Phần tự lấy sự kiện, bài hát, tin phim và dọn mục cũ chạy riêng, xem “Web tự cập nhật” trong [README chính](../README.md) và [TINH-TRANG.md](TINH-TRANG.md).

## Cách hoạt động

- Mỗi lượt kiểm tra các trang trong sitemap, tệp và liên kết nội bộ được tham chiếu trong HTML, dữ liệu sự kiện và độ mới của hai bản biên tập. Mở phần Annotations trong Actions để xem cảnh báo. Sau 60 ngày kho công khai không hoạt động, GitHub có thể ngừng lịch. Khi đó chọn Enable workflow rồi Run workflow trên nhánh main.
- Hai nguồn là [Tuổi Trẻ](https://tuoitre.vn/rss.htm) và [VnExpress](https://vnexpress.net/rss). Chỉ dùng tiêu đề, liên kết, tên báo và ngày đăng cho trang cá nhân. Xem lại điều khoản của hai báo trước khi thương mại hóa. Để ngừng một nguồn, bỏ địa chỉ của báo trong FEEDS và tên miền trong HOSTS tại tin.py.
- Bốn nhóm nguồn cấp tin cho trang chủ, Sự kiện, Đi lại, Cẩm nang, Xu hướng và Mew AI. Tin địa phương dùng chung giữa trang chủ và trang Sự kiện. Tin không thay thế lịch, không tự xác nhận nghệ sĩ, giờ, giá vé hay quyền vào cửa. Các trang hội viên và báo cáo không tải khung tin.
- Chỉ giữ tối đa sáu tiêu đề mỗi nhóm trong bảy ngày. Mỗi lượt kiểm tra tối đa 12 liên kết mới và luân phiên. Bỏ liên kết trả về 404 hoặc 410. Lỗi mạng và lỗi truy cập không phải bằng chứng bài bị gỡ. Khi một nguồn lỗi, giữ các tin còn hạn. Nếu không lấy được dữ liệu hợp lệ, không ghi đè tệp. Trình duyệt vẫn lọc tin hết hạn, kể cả khi đang đọc bản lưu.
- Tự động chỉ ghi tin-mew.json khi đổi nội dung. Xem [lịch sử tệp](https://github.com/mew08398/mew08398.github.io/commits/main/tin-mew.json) để khôi phục. Git từ chối ghi nếu main đã thay đổi trong lúc xử lý. Khi cần dừng, chọn Disable workflow. Muốn ẩn cả khung tin thì bỏ đoạn nạp hien.js ở cuối ngoai-tuyen.js.
- Chạy python3 tu-dong/test_tin.py để thử quy tắc lọc. Khi sửa mã trong thư mục này hoặc chạy thủ công, GitHub còn thử sáu trang ở 360 px và 1280 px bằng Chrome với dữ liệu mẫu, không gửi lượt xem đến GA4.

## Ưu tiên theo lượt xem nếu có quyền

Mặc định lấy đủ các nhóm mỗi lượt. Tùy chọn dùng dữ liệu tổng hợp 28 ngày đã kết thúc trên GA4 để xử lý nhóm có nhiều lượt xem trước. Chỉ thứ tự nhóm được chuyển sang bước tải tin. Không ghi số lượt, dữ liệu người xem hoặc khóa vào kho.

Muốn bật, quản trị viên cần cấp quyền Viewer trên thuộc tính GA4 cho tài khoản dịch vụ Google đã bật Analytics Data API. Dùng [Workload Identity Federation](https://github.com/google-github-actions/auth), giới hạn quyền mạo danh tài khoản dịch vụ cho đúng kho và nhánh main. Đặt hai biến Actions MEW_GA_PROVIDER (đường dẫn đầy đủ của provider) và MEW_GA_READER (email tài khoản dịch vụ). Không cần tạo khóa riêng. Thiếu cấu hình hoặc Google lỗi thì tiến trình lấy tin vẫn chạy.
