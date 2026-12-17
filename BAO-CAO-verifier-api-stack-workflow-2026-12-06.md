# Báo cáo — nâng cấp verifier và workflow web — 2026-12-06

## 1. Tổng quan & provenance

- Trang được kiểm tra: `examples/report-verifier.html`.
- Mục tiêu: nâng cấp report verifier bằng API server-side cùng origin; khiến giao diện fail-closed khi API không tới được; siết quy trình build theo đúng framework và artifact deployable; hoàn thiện responsive mobile.
- Hạng mục đã làm: thêm Vercel function `api/verify.js`, bộ audit `lib/report-audit.cjs`, hợp đồng/test API; thêm local integration server; mở rộng AGENTS/SKILL/README/workflow/report guide để yêu cầu build production thực, giữ nguyên React/TypeScript/Tailwind khi repo thực tế dùng các stack đó; sửa placeholder check để chấp nhận Markdown link hợp lệ; chỉnh dàn nút mobile.
- Stack phát hiện trong repo mục tiêu: trang verifier HTML/CSS/JS tĩnh cùng Vercel Node function; không có React/TypeScript/Tailwind app trong repo này. Không dựng giả một ứng dụng framework để tạo bằng chứng build.
- Người/agent thực hiện: Arena.ai Agent Mode.
- Công cụ: Python 3; Node.js 20; Playwright Chromium.
- Repo: `https://github.com/tiendatnodz/ai-web-skills`.
- Commit cục bộ chứa thay đổi mã: `3c39fcfbf21e7b8c67a898f13e190c855266a71f` (`v1.4.0: add stack-aware builds and fail-closed verifier API`). Chưa push được vì `git push origin main` thất bại: thiếu thông tin xác thực GitHub (`could not read Username for 'https://github.com'`).
- SHA-256 của trang đã kiểm tra: `8d044bb0196b8b67e473e5c22a637522e60e2cd11fb7e8bbe6b63739dc638a0d`.
- Giới hạn provenance: tên tác giả tự khai; SHA-256 chỉ gắn báo cáo với bytes trang, không xác thực danh tính.

## 2. Reproduced / Tái hiện

- Mở trang public đã nêu và kiểm tra API hiện hữu:
  - `GET https://ai-web-report-verifier-eight.vercel.app/api/verify` → HTTP 404 `NOT_FOUND`.
  - `POST https://ai-web-report-verifier-eight.vercel.app/api/verify` với JSON thử nghiệm vô hại → HTTP 404 `NOT_FOUND`.
- Tìm Vercel project theo `ai-web-report-verifier`, `report-verifier`, và tên sản phẩm hiển thị `proofline` đều không tìm thấy project trong quyền truy cập hiện có. Vì vậy không thay đổi hoặc tuyên bố đã deploy domain public.
- Tái hiện bản repo qua `node tools/verifier-dev-server.cjs 8000`, phục vụ giao diện và gọi đúng API handler Node tại `/api/verify`.

## 3. Measured / Đo lường

- Static checker: `python3 tools/check.py examples/report-verifier.html` → **0 FAIL, 0 WARN, 21 PASS**.
- Validator: `python3 tools/validate-skills.py` → **PASS, 0 failure(s)**.
- CLI report tests: `python3 tools/test-report-verifier.py` → **7/7 PASS**, gồm hash tamper, checker mismatch, heading thiếu, Markdown link hợp lệ và placeholder tường minh.
- UI verifier tests: `node tools/test-report-verifier-web.mjs` → **5/5 PASS**, gồm API outage fail-closed.
- API contract tests: `node tools/test-verifier-api.cjs` → **PASS**, gồm report hợp lệ/tampered, raw-byte SHA-256 với CRLF, input mismatch, payload limit, method và OPTIONS.
- Playwright trang demo: `node examples/playwright-check.mjs http://localhost:8000/examples/trang-gioi-thieu.html` → desktop 1440×900 và mobile 390×844; 0 lỗi console, không tràn ngang. Ba phần tử clipped được ghi nhận là nền aurora và hai thành phần screen-reader-only có chủ đích.
- Playwright verifier: `node examples/report-verifier-check.mjs http://localhost:8000/examples/report-verifier.html` → không tràn ngang tại 1440×900/390×844; ví dụ mẫu đạt; hash bị sửa bị từ chối; upload CRLF khớp SHA-256 bytes gốc.
- Đã mở và xem screenshot desktop/mobile tại `screenshots/report-verifier-desktop-1440.png` và `screenshots/report-verifier-mobile-390.png`. Mobile sau chỉnh sửa hiển thị nút chính toàn chiều rộng, hai nút phụ cân nhau, không còn nhãn bị ép xuống nhiều dòng.
- API local HTTP từ cùng origin chạy được trong browser integration test. API production trên domain nêu trên **chưa chạy được** vì 404.

## 4. Fixed / Đã sửa

| Phát hiện | Thay đổi | Kiểm tra lại |
|---|---|---|
| Bản web chỉ có kiểm tra phía client; API public chưa tồn tại | Thêm `POST /api/verify` dùng Vercel Node function; UI gọi endpoint và fail-closed khi lỗi/không đúng schema | API unit/contract pass; local browser gọi endpoint thật pass; public production vẫn 404 và được ghi là blocker |
| Upload file có thể bị newline normalization làm hash khác bytes gốc | Upload gửi bytes gốc dạng Base64; API đối chiếu text khi có cả hai và hash đúng raw bytes | CRLF browser-upload và API test pass |
| Placeholder scan có thể đánh nhầm cú pháp Markdown link | Chỉ nhận diện placeholder rõ ràng, giữ link Markdown hợp lệ | Python/API test: link hợp lệ pass, placeholder marker tường minh fail |
| Ba nút hành động bị ép chữ hẹp trên màn hình nhỏ | Reflow mobile thành nút kiểm chứng rộng, hai nút phụ theo hai cột, status riêng | Screenshot 390 px đã xem; không tràn ngang |
| Workflow cũ có thể khiến AI thay app framework bằng HTML đơn | Bổ sung bước detect manifest/lockfile, chạy production build native, kiểm tra output deployable và runtime browser | Validator và toàn bộ test repo pass; repo này là static HTML + Node function, không áp dụng React build |

## 5. Re-verified / Kiểm tra lại

- Chạy lại `python3 tools/check.py examples/report-verifier.html`: **0 FAIL, 0 WARN, 21 PASS**.
- Chạy lại `python3 tools/validate-skills.py`: **PASS, 0 failure(s)**.
- Chạy lại Python, UI và API tests: **7/7**, **5/5**, và API contract **PASS**.
- Chạy lại Playwright tại desktop 1440×900 và mobile 390×844; verifier sample đạt, tamper bị từ chối, raw CRLF upload qua server gate.
- POST đúng trang và báo cáo này tới API local: HTTP 200, verdict **ĐẠT**, `checker` = 0 FAIL / 0 WARN / 21 PASS, `reportChecks` trống.
- Bản local đã kiểm chứng đầy đủ; bước gọi API trên deployment production chưa đạt vì endpoint hiện trả HTTP 404. Không ghi nhận deployment là pass.

## 6. Not verified / Chưa kiểm tra

- Chưa publish lên `https://ai-web-report-verifier-eight.vercel.app/`: Vercel project/source tương ứng không hiện trong quyền truy cập; endpoint hiện tại trả 404. Cần cấp quyền hoặc link đúng Vercel project rồi redeploy function và HTML cùng một deployment.
- Chưa push commit lên GitHub vì môi trường hiện không có xác thực GitHub. Code commit vẫn nằm cục bộ; cần kết nối GitHub/thiết lập credential an toàn rồi push `main`.
- Chưa kiểm tra Safari/iOS hoặc thiết bị vật lý; browser visual test dùng Chromium.
- Static scan chỉ đọc HTML entry; không chứng minh CSS/JS/framework hydration hoặc mọi route runtime. Workflow mới bắt buộc Playwright trên production preview cho các app framework.

## 7. Files & links

- Giao diện verifier: `examples/report-verifier.html`.
- API: `api/verify.js` và `lib/report-audit.cjs`.
- Local integration server: `tools/verifier-dev-server.cjs`.
- Tests: `tools/test-verifier-api.cjs`, `tools/test-report-verifier-web.mjs`, `tools/test-report-verifier.py`, `examples/report-verifier-check.mjs`.
- Workflow/guide: `AGENTS.md`, `SKILL.md`, `docs/AI-WORKFLOW.md`, `docs/REPORT-GUIDE.md`, `README.md`.
- GitHub repo: `https://github.com/tiendatnodz/ai-web-skills` — commit cục bộ `3c39fcfbf21e7b8c67a898f13e190c855266a71f`; chưa push.
- Screenshot đã xem: `screenshots/report-verifier-desktop-1440.png`, `screenshots/report-verifier-mobile-390.png`.

## 8. Cách tự kiểm chứng

```bash
python3 tools/check.py examples/report-verifier.html
python3 tools/validate-skills.py
python3 tools/test-report-verifier.py
node tools/test-report-verifier-web.mjs
node tools/test-verifier-api.cjs
node tools/verifier-dev-server.cjs 8000
node examples/report-verifier-check.mjs http://localhost:8000/examples/report-verifier.html
python3 tools/verify-report.py examples/report-verifier.html BAO-CAO-verifier-api-stack-workflow-2026-12-06.md
```

Để hoàn tất production gate sau khi có project access, deploy `examples/report-verifier.html` cùng function `api/verify.js`, rồi kiểm tra `POST /api/verify` trên domain production. Hiện endpoint production trả **404**, nên gate này còn blocked.
