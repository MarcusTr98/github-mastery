# Kế hoạch nâng cấp GitHub Mastery

## 1. Nội dung và bảo mật

- [x] Đọc ghi chú phát hành trước khi nâng cấp [checkout](https://github.com/actions/checkout/releases/tag/v7.0.0), [setup-python](https://github.com/actions/setup-python/releases/tag/v7.0.0), [upload-artifact](https://github.com/actions/upload-artifact/releases/tag/v7.0.0), [configure-pages](https://github.com/actions/configure-pages/releases/tag/v6.0.0), [upload-pages-artifact](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0) và [deploy-pages](https://github.com/actions/deploy-pages/releases/tag/v5.0.0).
- [x] Thay GitHub Models ở chương 21 bằng nội dung Copilot.
- [x] Cập nhật ý tưởng so sánh mô hình và từ điển.
- [x] Nâng checkout, setup-python và upload-artifact lên v7.
- [x] Nâng configure-pages lên v6, upload-pages-artifact và deploy-pages lên v5.
- [x] Rà soát lệnh Git, YAML và mã mẫu.
- [x] Giải thích trường hợp không tìm thấy test trên Python 3.11 và 3.12.
- [x] Rà soát bảo mật token khi đồng bộ.
- [x] Giữ công khai tên tác giả, email và số điện thoại.
Đã bỏ qua bước chạy workflow trên repo nháp theo yêu cầu.

Kiểm tra cục bộ đã đạt với cú pháp JavaScript, Bash, YAML và JSON, lệnh Git trong kho tạm, test CSV và webhook. Đã mô phỏng kết nối kho riêng, từ chối kho công khai và xóa token khi API trả 401. Chưa chạy trên GitHub, Windows hoặc Docker.

## 2. Dữ liệu và trải nghiệm học

- [x] Dùng ID cố định cho câu hỏi và đáp án.
- [x] Sửa `readProgress` để hỗ trợ nhiều lựa chọn.
- [x] Chuyển đổi tiến độ cũ và giữ nguyên đáp án đã chọn.
- [x] Tự động kiểm thử xuất, nhập và đồng bộ tiến độ.
- [x] Mở rộng mỗi câu lên 3–4 lựa chọn, ưu tiên tình huống thực tế.
- [x] Thêm đầu ra mong đợi và cách tự kiểm tra cho từng ý tưởng.
- [x] Thống nhất xưng hô là “bạn”.

Chạy `node --test tests/progress.test.cjs` để kiểm tra chuyển đổi, xuất nhập và đồng bộ giả lập.

## 3. Chất lượng và bảo trì

- [x] Thêm workflow kiểm tra cú pháp JavaScript và liên kết hỏng.
- [x] Thêm `.github/dependabot.yml` để theo dõi Actions.
- [x] Viết script kiểm tra phiên bản Actions trong bài học.
- [x] Thêm `LICENSE` với thông báo bảo lưu quyền, chưa cấp phép mở.
- [x] Ghi ngày rà soát từng chương.
- [x] Tách nội dung, logic và giao diện rồi build thành một file HTML.

## Trước khi phát hành

- [x] Kiểm tra sáng và tối trên Chromium mô phỏng điện thoại 390×844 và máy tính 1440×900.
- [x] Thử xuất, nhập và đồng bộ dữ liệu v1 và v2 trên Chromium với GitHub API giả lập.
- [x] Đối chiếu đáp án đã lưu sau khi đổi thứ tự lựa chọn.
- [x] Mở HTML offline và thử in.
- [x] Chạy 4 nhóm kiểm thử, kiểm tra cú pháp, build lặp lại, kiểm tra 34 URL và 6 Actions cục bộ.
- [x] [Workflow GitHub Actions của v1.0.0](https://github.com/MarcusTr98/github-mastery/actions/runs/51759980879) đã chạy thành công trên commit `e7b4b72`.
- [x] Cập nhật README và viết [ghi chú phát hành](RELEASE_NOTES.md).
- [x] Đã đẩy [tag v1.0.0](https://github.com/MarcusTr98/github-mastery/tree/v1.0.0) lên GitHub.

## v1.0.2 · Bảo vệ tiến độ và gia cố bảo mật

### Chuẩn bị

- [ ] Xuất JSON dự phòng từ trình duyệt có tiến độ thật trước khi cập nhật.
- [x] Lưu bản JSON dự phòng khi trình duyệt mở tiến độ hiện có lần đầu trên v1.0.2, cho phép tải từ Cài đặt.
- [x] Tạo nhánh `fix/progress` từ `main`.

### 1. Ngăn mất tiến độ

- [x] Khi đọc bộ nhớ trình duyệt, bỏ riêng trường sai và giữ các trường hợp lệ.
- [x] Tự sao lưu bản gốc trước khi phục hồi dữ liệu lỗi.
- [x] Nếu dữ liệu hỏng hoàn toàn, cảnh báo và không tự ghi đè.
- [x] Giữ kiểm tra nghiêm ngặt khi nhập JSON và đồng bộ GitHub.
- [x] Lắng nghe `storage` và hợp nhất thay đổi giữa các tab, kể cả khi lưu gần đồng thời.
- [x] Kiểm thử dữ liệu lỗi, bản sao dự phòng và nhiều tab.

### 2. Bảo mật

- [x] Thêm CSP trong `src/template.html`, giới hạn `connect-src` ở https://api.github.com.
- [x] Thử nút onclick, đồng bộ, tải HTML và mở offline với CSP.
- [x] Ghim checkout trong `.github/workflows/check.yml` bằng SHA đầy đủ.
- [x] Kiểm tra và bật ruleset yêu cầu check đạt trước khi merge vào main.
- [x] Kiểm tra và bật Secret Scanning và Push Protection.

### 3. Tích hợp

- [x] Sửa src, chạy `node scripts/build.mjs` và `node --test tests/progress.test.cjs`.
- [x] Mở [PR #1](https://github.com/MarcusTr98/github-mastery/pull/1) và xác nhận [CI thành công](https://github.com/MarcusTr98/github-mastery/actions/runs/51764661006).
- [x] Merge vào main tại commit `cac455f`.
