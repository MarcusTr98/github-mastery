# GitHub Mastery v1.0.0 · 25/12/2026

Tải `index.html` và mở bằng trình duyệt để học ngoại tuyến. Bạn cần Internet khi đồng bộ hoặc mở tài liệu bên ngoài.

## Trước khi cập nhật

Xuất một bản sao tiến độ từ mục Cài đặt & bản in. Cập nhật sách trên tất cả thiết bị trước khi đồng bộ. Bản mới đọc được dữ liệu v1, nhưng bản cũ không đọc được dữ liệu v2. Nếu đổi trình duyệt hoặc vị trí file khiến tiến độ không hiện, hãy nhập lại bản sao JSON.

## Thay đổi chính

- Mỗi chương có câu hỏi ba lựa chọn và ngày rà soát. Cả 62 ý tưởng đều có đầu ra và cách tự kiểm tra.
- Chương 21 hướng dẫn dùng Copilot để viết test tái hiện lỗi CSV. Chương 8 giải thích kết quả khi Python không tìm thấy test.
- Cập nhật sáu GitHub Actions trong các ví dụ.
- Lưu đáp án bằng mã cố định để giữ lựa chọn khi đổi thứ tự. Cập nhật bộ đếm ngay sau khi tải tiến độ và xóa token khỏi bộ nhớ khi GitHub trả lỗi 401.
- Tách mã nguồn và bổ sung quy trình build, kiểm thử, kiểm tra liên kết và theo dõi phiên bản Actions.

## Phạm vi kiểm tra

Đã kiểm tra trên Chromium ở kích thước máy tính và điện thoại mô phỏng, cả sáng và tối. Đã mở file tải về khi ngoại tuyến và in thử ra PDF đủ 23 chương. Kiểm thử đồng bộ dùng GitHub API giả lập. Chưa kiểm tra trên điện thoại thật hoặc chạy workflow trên GitHub.
