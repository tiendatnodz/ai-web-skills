#!/usr/bin/env python3
"""Deterministic smoke tests for the report verifier: pass, hash tamper, claim tamper, missing heading."""
import hashlib
import importlib.util
import subprocess
import sys
import tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location("verify_report", HERE / "verify-report.py")
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

PAGE = '''<!doctype html><html lang="vi"><head><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><style>
body{font-size:16px;padding:env(safe-area-inset-top)}button{min-height:44px;font-size:clamp(16px,2vw,18px)}
:focus-visible{outline:2px solid blue}@media(prefers-reduced-motion:reduce){*{animation:none}}
@supports not (backdrop-filter:blur(1px)){.glass{background:#fff}}
</style></head><body><a class="skip-link" href="#main">Bỏ qua</a><main id="main"><p aria-live="polite">Sẵn sàng</p></main></body></html>'''


def report_for(page_text):
    page = Path(tempfile.gettempdir()) / "report-verifier-test-page.html"
    page.write_text(page_text, encoding="utf-8")
    f, w, p, _ = module.run_checker(page)
    digest = hashlib.sha256(page.read_bytes()).hexdigest()
    report = f'''# Test report

## 1. Tổng quan & provenance
- Người/agent thực hiện: Test agent
- SHA-256 của file trang: `{digest}`

## 2. Reproduced / Tái hiện
- Mở trang và xác nhận phản hồi.

## 3. Measured / Đo lường
- Checker: {f} FAIL, {w} WARN, {p} PASS
- Screenshots 1440 × 900 và 390 × 844: chưa chụp trong kiểm thử tự động.

## 4. Fixed / Đã sửa
- Không có warning trong fixture.

## 5. Re-verified / Kiểm tra lại
- Chạy lại checker; kết quả khớp.

## 6. Not verified / Chưa kiểm tra
- Chưa kiểm tra trình duyệt trực quan trong smoke test.

## 7. Files & links
- [Trang fixture](https://example.test/fixture.html) và báo cáo tạm.

## 8. Cách tự kiểm chứng
- Chạy `python3 tools/check.py fixture.html`.
'''
    return page, report


def expect(name, condition):
    if not condition:
        raise AssertionError(f"FAIL: {name}")
    print(f"[PASS] {name}")


def main():
    with tempfile.TemporaryDirectory(prefix="report-verifier-") as td:
        report_path = Path(td) / "report.md"
        page, report = report_for(PAGE)
        report_path.write_text(report, encoding="utf-8")
        good = module.verify(page, report_path)
        expect("valid report passes", good["verdict"] == "ĐẠT")

        bad_hash = report.replace(hashlib.sha256(page.read_bytes()).hexdigest(), "0" * 64)
        report_path.write_text(bad_hash, encoding="utf-8")
        expect("tampered page hash fails", module.verify(page, report_path)["verdict"] == "CHƯA ĐẠT")

        summary = f"{good['checker']['fail']} FAIL, {good['checker']['warn']} WARN, {good['checker']['pass']} PASS"
        wrong_claim = report.replace(summary, "9 FAIL, 8 WARN, 7 PASS")
        report_path.write_text(wrong_claim, encoding="utf-8")
        expect("checker claim mismatch fails", module.verify(page, report_path)["verdict"] == "CHƯA ĐẠT")

        wrong_pass_count = report.replace(summary, f"{good['checker']['fail']} FAIL, {good['checker']['warn']} WARN, 999 PASS")
        report_path.write_text(wrong_pass_count, encoding="utf-8")
        expect("pass-count mismatch fails", module.verify(page, report_path)["verdict"] == "CHƯA ĐẠT")

        missing = report.replace("## 8. Cách tự kiểm chứng", "## 8. Misc")
        report_path.write_text(missing, encoding="utf-8")
        expect("missing required heading fails", module.verify(page, report_path)["verdict"] == "CHƯA ĐẠT")

        with_placeholder = report.replace("- [Trang fixture](https://example.test/fixture.html) và báo cáo tạm.", "- [Trang fixture](https://example.test/fixture.html) [TODO: add screenshot]")
        report_path.write_text(with_placeholder, encoding="utf-8")
        placeholder_result = module.verify(page, report_path)
        expect("Markdown links are allowed but explicit placeholders fail",
               placeholder_result["verdict"] == "CHƯA ĐẠT" and any("placeholder" in reason.lower() for reason in placeholder_result["fail_reasons"]))

        scaffold = Path(td) / "generated.md"
        generated = subprocess.run(
            [sys.executable, str(HERE / "generate-report.py"), str(page), "--out", str(scaffold)],
            capture_output=True, text=True,
        )
        scaffold_text = scaffold.read_text(encoding="utf-8") if scaffold.exists() else ""
        expect("report generator includes real checker summary and page hash",
               generated.returncode == 0 and f"{good['checker']['fail']} FAIL, {good['checker']['warn']} WARN, {good['checker']['pass']} PASS" in scaffold_text
               and hashlib.sha256(page.read_bytes()).hexdigest() in scaffold_text)

    print("\n7/7 report verifier tests passed.")


if __name__ == "__main__":
    main()
