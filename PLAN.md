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
