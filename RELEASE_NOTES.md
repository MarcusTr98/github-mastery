# GitHub Mastery v1.0.2 · 25/12/2026

Bản này giúp bảo vệ tiến độ khi bạn mở nhiều tab hoặc khi trình duyệt lưu dữ liệu không đầy đủ.

**[Tải index.html để học offline](https://github.com/MarcusTr98/github-mastery/releases/download/v1.0.2/index.html)** · [Học online](https://marcustr98.github.io/github-mastery/)

## Cập nhật bản offline

1. Trong bản cũ, chọn **Cài đặt & bản in → Xuất tiến độ** và giữ file JSON.
2. Đóng các tab đang mở bản cũ. Tải `index.html` ở trên rồi mở bằng trình duyệt.
3. Kiểm tra các chương đã học và bài đã lưu. Nếu tiến độ chưa hiện, chọn **Nhập tiến độ** và mở file JSON ở bước 1. Thao tác nhập sẽ thay thế tiến độ hiện tại.

## Bảo vệ tiến độ

- Khi lần đầu đọc được tiến độ hiện có, ứng dụng giữ một bản sao trong trình duyệt. Vào **Cài đặt & bản in → Tải bản dự phòng v1.0.2** để lưu bản sao ra file.
- Nếu một số trường bị lỗi, ứng dụng sao lưu dữ liệu gốc và giữ các trường hợp lệ. Nếu không đọc được bản lưu, ứng dụng cảnh báo và dừng tự động ghi đè.
- Các tab dùng chung bộ nhớ trình duyệt sẽ gộp thay đổi ở những mục khác nhau. Ví dụ, bạn có thể lưu chương 1 ở tab A và chương 2 ở tab B mà vẫn giữ cả hai.
- Định dạng tiến độ v2 được giữ nguyên. File JSON nhập vào và dữ liệu tải từ GitHub vẫn phải vượt qua kiểm tra đầy đủ.

## Bảo mật

Ứng dụng giới hạn kết nối dữ liệu tới GitHub API và kiểm tra mã JavaScript bằng CSP. Bạn vẫn có thể đọc bài, làm trắc nghiệm và in khi không có mạng. Đồng bộ GitHub và mở tài liệu bên ngoài cần Internet.

---

# GitHub Mastery v1.0.1 · 25/12/2026

[Tải index.html để học offline](https://github.com/MarcusTr98/github-mastery/releases/download/v1.0.1/index.html) rồi mở bằng trình duyệt. Bản offline đã có cùng tính năng phân trang Kho công thức như [bản online](https://marcustr98.github.io/github-mastery/#5).

## Kho công thức

- Duyệt 23 công thức trên 3 trang, mỗi trang tối đa 8 mục.
- Tìm theo chương, tên file hoặc đoạn mã trên cả 3 trang. Ví dụ, nhập `matrix.yml` để tìm công thức kiểm thử ở chương 8.
- Khi in Kho công thức, bạn nhận được tất cả kết quả khớp với bộ lọc, kể cả các mục ở trang khác.

## Cập nhật từ v1.0.0

Định dạng tiến độ v2 vẫn giữ nguyên. Hãy xuất tiến độ trong **Cài đặt & bản in** trước khi thay file cũ. Nếu mở file mới mà chưa thấy tiến độ, bạn có thể nhập lại bản JSON đã lưu.

---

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
