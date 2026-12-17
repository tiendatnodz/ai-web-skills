# Báo cáo — nâng cấp verifier và workflow web — 2026-12-06

## 1. Tổng quan & provenance

- Trang được kiểm tra: `examples/report-verifier.html`.
- Mục tiêu: thêm API server-side, bắt buộc verifier fail-closed, giữ stack gốc khi build web và làm UI tốt hơn trên mobile.
- Hạng mục đã làm: thêm Vercel function `api/verify.js` và audit module `lib/report-audit.cjs`; thêm kiểm thử API + local integration server; sửa SHA-256 khi upload CRLF để đối chiếu bytes file gốc; giữ link Markdown hợp lệ trong khi phát hiện placeholder rõ ràng; sắp lại nút mobile; cập nhật AGENTS/SKILL/README/workflow/report guide về build đúng framework và kiểm tra artifact deployable; thêm Vercel rewrite từ `/` tới UI.
- Stack của repo mục tiêu: HTML/CSS/JS tĩnh + Vercel Node function. Repo không có React/TypeScript/Tailwind app; không dựng giả framework build.
- Người/agent thực hiện: Arena.ai Agent Mode.
- Công cụ: Python 3, Node.js 20, Playwright Chromium.
- Repo: `https://github.com/tiendatnodz/ai-web-skills`.
- Code đã push lên `main`: `4b595c3d51acd240b8d530c0ead9a5dc68ec89b9` (`fix: route verifier root to hosted UI`).
- Vercel production deployment: `dpl_7UW9GPsgvEzb5HzVZbLGCSbh52HH`, trạng thái **READY**, target **production**, alias `ai-web-report-verifier-eight.vercel.app`.
- SHA-256 của trang được kiểm tra: `8d044bb0196b8b67e473e5c22a637522e60e2cd11fb7e8bbe6b63739dc638a0d`.
- Tên tác giả trong báo cáo là tự khai; hash liên kết nội dung, không xác thực danh tính.

## 2. Reproduced / Tái hiện

- Trước deploy, `POST https://ai-web-report-verifier-eight.vercel.app/api/verify` trả HTTP 404 — API chưa có trên deployment cũ.
- Đã deploy HTML + function lên đúng project Vercel hiện hữu; `GET https://ai-web-report-verifier-eight.vercel.app/` sau deploy trả HTTP 200 và phục vụ UI mới.
- `POST` đến API production với đúng trang và báo cáo kiểm thử này trả HTTP 200, verdict **ĐẠT**.
- Preview deployment được tạo trước để kiểm tra build nhưng bị Vercel Authentication bảo vệ; không dùng preview đó làm bằng chứng browser. Browser test cuối chạy trên domain production public.

## 3. Measured / Đo lường

- Static checker: `python3 tools/check.py examples/report-verifier.html` → **0 FAIL, 0 WARN, 21 PASS**.
- Validator: `python3 tools/validate-skills.py` → **PASS, 0 failure(s)**.
- CLI report tests: `python3 tools/test-report-verifier.py` → **7/7 PASS**.
- UI tests: `node tools/test-report-verifier-web.mjs` → **5/5 PASS**, gồm trường hợp API outage phải fail-closed.
- API contract tests: `node tools/test-verifier-api.cjs` → **PASS**, gồm hash tamper, raw-byte SHA-256 khi CRLF, mismatch input, payload limit và method handling.
- Playwright local: `node examples/playwright-check.mjs http://localhost:8000/examples/trang-gioi-thieu.html` → desktop 1440×900 và mobile 390×844, 0 lỗi console và không tràn ngang. Ba phần tử clipped là aurora nền và hai thành phần screen-reader-only có chủ đích.
- Playwright production: `node examples/report-verifier-check.mjs https://ai-web-report-verifier-eight.vercel.app/` → không tràn ngang ở 1440×900/390×844; mẫu đạt, hash bị sửa bị từ chối, upload CRLF được server đối chiếu đúng bytes.
- API production với trang + báo cáo cuối: HTTP 200; verdict **ĐẠT**; checker 0 FAIL / 0 WARN / 21 PASS; `reportChecks` rỗng.
- Đã xem screenshot production tại `screenshots/report-verifier-desktop-1440.png` và `screenshots/report-verifier-mobile-390.png`.

## 4. Fixed / Đã sửa

| Phát hiện | Thay đổi | Kiểm tra lại |
|---|---|---|
| Verifier cũ chỉ kiểm tra phía client, API public trả 404 | Thêm `/api/verify`, deploy cùng UI, UI fail-closed nếu API lỗi | API production HTTP 200, verdict ĐẠT; browser test public pass |
| CRLF có thể làm lệch hash giữa file upload và textarea | Gửi bytes gốc Base64; API kiểm tra nội dung UTF-8 và hash bytes thực | Upload CRLF pass cả API test và Playwright production |
| Placeholder scan có thể đánh nhầm cú pháp Markdown link | Cho phép Markdown link hợp lệ, vẫn từ chối marker placeholder rõ ràng | Python/API test pass với link hợp lệ và fail với placeholder |
| Hành động trên mobile bị ép chữ xuống nhiều dòng | Nút chính toàn chiều rộng, nút phụ chia hai cột | Screenshot mobile đã xem, không tràn ngang |
| Quy trình có thể thay ứng dụng framework bằng HTML mockup | Bổ sung detect stack, production build, kiểm tra output deployable và Playwright runtime | Validator và CI test set hiện có pass; repo này dùng static HTML + Node function |

## 5. Re-verified / Kiểm tra lại

- Chạy lại checker, validator, Python/API/UI tests và Playwright sau khi sửa: tất cả pass theo số liệu ở mục 3.
- Đối chiếu SHA-256: khớp `8d044bb0196b8b67e473e5c22a637522e60e2cd11fb7e8bbe6b63739dc638a0d`.
- Gọi API production bằng đúng HTML và báo cáo này: HTTP 200, verdict **ĐẠT**, 0 FAIL / 0 WARN / 21 PASS, `reportChecks` trống.
- Xác nhận Vercel deployment production ở trạng thái READY và domain production đang trả UI mới.

## 6. Not verified / Chưa kiểm tra

- Chưa kiểm tra Safari/iOS hoặc thiết bị vật lý; browser run dùng Chromium.
- Vercel project hiện chưa kết nối GitHub integration. Production đã deploy bằng file-based deployment; các commit GitHub tiếp theo sẽ không tự deploy cho tới khi project được liên kết repo trong Vercel.
- Preview deployment yêu cầu Vercel Authentication nên không dùng preview làm bằng chứng; production domain đã được kiểm tra công khai trực tiếp.
- SHA-256 không chứng minh danh tính người tạo hay xác thực ảnh chụp.

## 7. Files & links

- UI: `examples/report-verifier.html`.
- Function và audit: `api/verify.js`, `lib/report-audit.cjs`.
- Local API test server: `tools/verifier-dev-server.cjs`.
- Tests: `tools/test-verifier-api.cjs`, `tools/test-report-verifier-web.mjs`, `tools/test-report-verifier.py`, `examples/report-verifier-check.mjs`.
- Quy trình: `AGENTS.md`, `SKILL.md`, `README.md`, `docs/AI-WORKFLOW.md`, `docs/REPORT-GUIDE.md`.
- GitHub: `https://github.com/tiendatnodz/ai-web-skills` — code commit `4b595c3d51acd240b8d530c0ead9a5dc68ec89b9` đã push.
- Website production: `https://ai-web-report-verifier-eight.vercel.app/`.
- Vercel deployment: `dpl_7UW9GPsgvEzb5HzVZbLGCSbh52HH`.
- Screenshot production đã xem: `screenshots/report-verifier-desktop-1440.png`, `screenshots/report-verifier-mobile-390.png`.

## 8. Cách tự kiểm chứng

```bash
python3 tools/check.py examples/report-verifier.html
python3 tools/validate-skills.py
python3 tools/test-report-verifier.py
node tools/test-report-verifier-web.mjs
node tools/test-verifier-api.cjs
node examples/report-verifier-check.mjs https://ai-web-report-verifier-eight.vercel.app/
python3 tools/verify-report.py examples/report-verifier.html BAO-CAO-verifier-api-stack-workflow-2026-12-06.md
```
