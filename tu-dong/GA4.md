# Ưu tiên chuyên mục được xem nhiều

Có thể dùng kết nối Google Cloud trong README hoặc một dự án Apps Script riêng chỉ đọc GA4. Cách sau không cần bảng tính hay quyền đọc Drive.

1. Đăng nhập tài khoản có quyền xem GA4 của Mew và mở [Apps Script](https://script.google.com/home). Chọn dự án mới và chép [GA4.gs](https://github.com/mew08398/mew08398.github.io/blob/main/tu-dong/GA4.gs) vào trình soạn thảo. Không chỉnh dự án báo cáo cũ.
2. Ở mục **Dịch vụ**, bấm dấu cộng, thêm **Google Analytics Data API** với tên AnalyticsData. Lưu dự án. Trong phần cài đặt, nên dùng quyền Analytics chỉ đọc (analytics.readonly).
3. Chọn **Triển khai → Lần triển khai mới → Ứng dụng web**. Chạy dưới tài khoản có quyền xem GA4. Để GitHub gọi được mà không đăng nhập Google, chọn đối tượng có thể truy cập là **Bất kỳ ai** nếu chính sách tài khoản cho phép. Ứng dụng chỉ trả về thứ tự bốn nhóm khi yêu cầu có mã riêng. Không công khai số lượt, đường dẫn từng trang hay thông tin người dùng.
4. Chạy hàm **caiDatGA4** một lần, kiểm tra quyền trước khi cấp. Tại [Actions Secrets](https://github.com/mew08398/mew08398.github.io/settings/secrets/actions), tạo MEW_GA_URL với đường dẫn ứng dụng kết thúc bằng /exec. Thêm MEW_GA_TOKEN với giá trị MEW_SECRET trong Cài đặt dự án → Thuộc tính tập lệnh. Giữ kín hai giá trị này, không dán vào trò chuyện, kho công khai hoặc Variables.
5. Mở [lịch cập nhật](https://github.com/mew08398/mew08398.github.io/actions/workflows/mew.yml), chọn **Run workflow** trên main. Kiểm tra bước nhận thứ tự từ Apps Script. Nếu thiếu dữ liệu hoặc mất kết nối, trang vẫn xử lý đủ các nhóm theo lịch.

Thứ tự dựa trên lượt xem trong 28 ngày trọn vẹn gần nhất. Khi bằng nhau, ưu tiên nhóm có mức tăng tuyệt đối cao hơn trong 7 ngày vừa qua so với 7 ngày trước đó. Nếu đã có quyền trực tiếp qua Google Cloud thì ưu tiên dùng kết nối này.

Để ngừng, xóa hai secret và lưu trữ bản triển khai. Khi cần đổi mã, xóa thuộc tính MEW_SECRET trong dự án, chạy lại caiDatGA4 rồi cập nhật MEW_GA_TOKEN.
