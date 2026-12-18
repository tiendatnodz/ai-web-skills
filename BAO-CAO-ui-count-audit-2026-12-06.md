# Báo cáo QA — tách bộ đếm verifier

**Ngày:** 2026-12-06  
**Trạng thái:** Đã sửa và kiểm thử tại local; **chưa phát hành lên production**.

## Tóm tắt thay đổi

Trong `examples/report-verifier.html`, kết quả được chia thành hai nhóm độc lập:

- **HTML · kiểm tra trang** — dùng các check chi tiết từ phản hồi API làm nguồn chuẩn.
- **Markdown · kiểm tra báo cáo** — kiểm tra cấu trúc, summary, tác giả, SHA-256, kích thước ảnh và placeholder.

Các `reportChecks` từ API là kết quả xác nhận lại cùng những mục Markdown, nên không còn được chèn thêm lần nữa vào danh sách và cộng trùng. Khi Markdown không có checker summary, UI cũng không tạo thêm một lỗi “summary không khớp” bên cạnh lỗi “thiếu summary”. Bộ đếm trên mỗi nhóm và tổng quan vẫn tính đúng theo các dòng kiểm tra đang hiển thị.

## Tái hiện đầu vào được báo

Đã chạy đúng cặp đầu vào:

- HTML: `1`
- Markdown: `1`

### Kết quả API

- HTTP **200**
- Checker HTML: **12 FAIL / 0 WARN / 9 PASS**
- Audit Markdown từ API: **13 FAIL / 0 WARN**
- Verdict: **CHƯA ĐẠT**

Các lỗi Markdown gồm thiếu 8 heading bắt buộc, thiếu checker summary, trang HTML còn FAIL, thiếu khai báo người/agent, thiếu SHA-256 và thiếu nhắc screenshot 1440 + 390.

### Vì sao UI cũ có thể hiện đúng 11 PASS / 40 FAIL

Con số này khớp chính xác với cách UI cũ cộng các nhóm:

- 12 lỗi từ checker HTML;
- 14 lỗi audit Markdown phía trình duyệt (trong đó có thêm một lỗi so sánh summary dù summary hoàn toàn chưa tồn tại);
- 13 lỗi Markdown trả về từ API bị thêm lặp lại;
- 1 dòng FAIL riêng cho verdict API.

Tổng: **40 FAIL**. PASS là **9 từ HTML + 2 từ Markdown = 11 PASS**. API và kiểm tra trình duyệt đã cùng đánh giá các mục audit báo cáo, vì vậy cộng các bản sao từ API làm tổng số gây hiểu nhầm.

### Kết quả sau sửa

- HTML: **12 FAIL / 0 WARN / 9 PASS**
- Markdown: **13 FAIL / 0 WARN / 2 PASS**
- Tổng các dòng duy nhất đang hiển thị: **25 FAIL / 0 WARN / 11 PASS**
- Verdict: **CHƯA ĐẠT**

## Kiểm thử đã chạy

- `node --check` trên JavaScript inline trong trang: **PASS**.
- `node examples/report-verifier-check.mjs http://127.0.0.1:8000/examples/report-verifier.html`: **PASS** — ví dụ đạt, hash sai bị từ chối, upload UTF-8/CRLF được giữ nguyên hash, viewport desktop 1440 và mobile 390 không tràn ngang.
- Chụp và xem lại kết quả ở cả hai viewport sau khi nhập `1`/`1`: thấy rõ hai nhóm bộ đếm; **36 dòng** hiển thị (12+9 HTML, 13+2 Markdown), không có dòng API audit bị cộng lặp.
- Gọi API local `/api/verify` với `1`/`1`: **HTTP 200**, thống kê đúng như trên.
- Chưa chạy lại phép thử trình duyệt với production sau sửa vì bản sửa chưa được deploy.

## Trạng thái deployment production và domain

- Vercel CLI tìm đúng project `ai-web-report-verifier` và đã upload mã nguồn (6.6 MB) tới Vercel.
- Build bị Vercel chặn với **`TEAM_ACCESS_REQUIRED`**: commit author hiện tại không có quyền trong team của project. Deployment `dpl_AbEnMWN6EVHFCLBcuGdyRsGZcK4n` ở trạng thái blocked; **không được promote lên production**. Trang production đã kiểm tra lại vẫn phục vụ bản UI cũ.
- Vercel yêu cầu cấp quyền team cho commit author rồi tạo deployment mới. Chưa tự mời thành viên hoặc giả lập danh tính để vượt kiểm soát quyền.
- `proofline.vercel.app` đang phục vụ một ứng dụng khác; **không dùng domain này**.
- Chưa xác nhận alias/domain ngắn nào thuộc quyền sử dụng. `webproof.vercel.app` trả `DEPLOYMENT_NOT_FOUND`, không đủ chứng minh domain còn trống.
- Cần project owner cấp quyền phù hợp cho commit author (sau khi xác nhận đúng người) rồi chạy deploy lại; sau đó mới kiểm tra/đổi alias.

## Tệp liên quan

- UI đã sửa: `examples/report-verifier.html`
- Screenshot kết quả desktop: `screenshots/verifier-result-1440.png`
- Screenshot kết quả mobile: `screenshots/verifier-result-390.png`
