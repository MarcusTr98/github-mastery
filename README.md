# GitHub Mastery

**[Học online trên GitHub Pages](https://marcustr98.github.io/github-mastery/)** · **[Tải index.html từ Release mới nhất để học offline](https://github.com/MarcusTr98/github-mastery/releases/latest/download/index.html)**

GitHub Mastery là giáo án số bằng tiếng Việt dành cho người muốn tự học Git và GitHub qua một dự án thực tế. Bạn sẽ theo chân ứng dụng xuất hóa đơn HoaDon từ lần lưu mã đầu tiên đến khi kiểm thử, đóng gói và phát hành cho người dùng.

## Bạn sẽ học gì?

Chương trình đào tạo online gồm **23 chương, 9 bài thực hành và 62 ý tưởng tự luyện**. Bạn có thể học theo lộ trình hoặc mở Kho công thức để tìm ví dụ cho công việc đang làm.

- **Quản lý mã nguồn** — tạo kho, chia nhánh, xem lịch sử và hoàn tác thay đổi.
- **Làm việc nhóm** — báo lỗi bằng Issue, gửi Pull Request và duyệt mã.
- **Tự động hóa** — chạy kiểm thử trên nhiều hệ điều hành, đóng gói ứng dụng và mô phỏng quy trình CI/CD.
- **Phát hành** — tạo tag, đính kèm bản tải về, triển khai GitHub Pages và quản lý quyền truy cập.

## Chọn cách học

- **Online** — mở [lộ trình học](https://marcustr98.github.io/github-mastery/#1) và bắt đầu từ chương 1.
- **Offline** — tải [index.html](https://github.com/MarcusTr98/github-mastery/releases/latest/download/index.html) rồi mở bằng trình duyệt. Bạn không cần cài thư viện. Các bài thao tác trên GitHub và đồng bộ tiến độ cần Internet.

Trình duyệt lưu tiến độ trên thiết bị của bạn. Trước khi chuyển giữa bản online và offline, hãy vào **Cài đặt & bản in → Xuất tiến độ**, rồi nhập file JSON ở bản còn lại. Để đồng bộ qua GitHub, xem chương 23 và chỉ cấp token cho kho riêng `github-mastery-data`.

## Cập nhật phiên bản

- **[v1.0.1](https://github.com/MarcusTr98/github-mastery/releases/tag/v1.0.1) · 25/12/2026** — [Kho công thức](https://marcustr98.github.io/github-mastery/#5) chia thành 3 trang trên cả bản online và offline. Bạn có thể tìm theo chương, tên file hoặc đoạn mã.
- **[v1.0.0](https://github.com/MarcusTr98/github-mastery/releases/tag/v1.0.0) · 25/12/2026** — bổ sung câu hỏi ba lựa chọn, cách tự kiểm tra và định dạng tiến độ v2. Xem [hướng dẫn chuyển tiến độ](RELEASE_NOTES.md).

Bản online lấy từ nhánh `main`. Liên kết tải offline luôn trỏ tới Release mới nhất nên có thể chưa bao gồm thay đổi vừa cập nhật trên web.

Biên soạn bởi **Marcus Tran**.

## Chỉnh sửa và kiểm tra

Dùng Node.js 22 trở lên. Không cần cài gói npm.

- Sửa bài học, câu hỏi, từ điển và ý tưởng trong `src/content.js`. Cập nhật ngày trong `reviewed("YYYY-MM-DD", …)` khi rà soát từng chương. Giữ nguyên mã câu hỏi và đáp án khi đổi thứ tự.
- Sửa giao diện trong `src/template.html`, `src/styles.css` và `src/app.js`. Logic lưu và đồng bộ nằm trong `src/progress.js` và `src/sync.js`.
- Chạy các lệnh sau từ thư mục gốc. Commit cả mã nguồn và `index.html` đã build để GitHub Pages hiển thị đúng phiên bản.

```sh
node scripts/build.mjs
node --test tests/*.test.cjs
node scripts/check-links.mjs
node scripts/check-actions.mjs
```

Hai lệnh cuối cần Internet. Trình kiểm tra liên kết kiểm tra đường dẫn nội bộ và phản hồi HTTP của trang đích, bỏ qua phần sau dấu # của URL ngoài. Trình kiểm tra Actions so sánh phiên bản chính trong bài học với bản phát hành ổn định mới nhất trên GitHub.

Workflow chạy khi mở PR, push lên main, chạy thủ công hoặc vào thứ Hai hằng tuần. Bước so sánh phiên bản Actions chỉ chạy theo lịch hoặc khi chạy thủ công. Dependabot theo dõi các action trong workflow của repo.

Xem [kế hoạch nâng cấp](PLAN.md) để theo dõi tiến độ.
