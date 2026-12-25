# GitHub Mastery

[Bản v1.0.0 và hướng dẫn chuyển tiến độ](RELEASE_NOTES.md)

Cẩm nang GitHub tiếng Việt với 23 chương, 9 bài thực hành và mô phỏng CI/CD.

Mở index.html trực tiếp bằng trình duyệt. Không cần cài thư viện. Tiến độ lưu trong trình duyệt. Để chuyển máy, xem chương 23 và mở Cài đặt & bản in → Đồng bộ cá nhân. Chỉ cấp token cho kho private `github-mastery-data`, không đưa token vào mã nguồn.

GitHub Pages dùng nhánh main, thư mục gốc.

Tổng hợp và biên soạn quy trình thực hành bởi **Marcus Tran**.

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
