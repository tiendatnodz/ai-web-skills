#!/usr/bin/env python3
"""
verify-report.py — verify a Markdown report against a real HTML page.

Checks (same logic as examples/report-verifier.html):
  1. All 5 evidence sections present (EN/VI headings accepted)
  2. Checker claim present and MATCHING the page's real check results
  3. Screenshots at 1440 + 390 mentioned
  4. No subjective phrases without evidence
  5. No placeholders in the report

Usage:
    python3 tools/verify-report.py <page.html> <report.md> [--json]

Exit 0 = ĐẠT (PASS), exit 1 = CHƯA ĐẠT (FAIL, reasons printed).
"""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

SECTIONS = [
    ("Tổng quan", r"overview|tổng quan"),
    ("Reproduced", r"reproduced|tái hiện|tai hien"),
    ("Measured", r"measured|đo lường|do luong"),
    ("Fixed", r"\bfixed\b|đã sửa|da sua"),
    ("Re-verified", r"re-verified|reverified|kiểm tra lại|kiem tra lai"),
    ("Not verified", r"not verified|chưa kiểm tra|chua kiem tra"),
    ("Files & links", r"files?\s*(?:&|and)\s*links?|tệp và liên kết"),
    ("Cách tự kiểm chứng", r"cách tự kiểm chứng|how to verify yourself|tự kiểm chứng"),
]

SUBJECTIVE = [
    r"should work", r"looks good", r"probably fine", r"probably works",
    r"i think it", r"seems fine", r"chắc là được", r"có vẻ ổn",
    r"nên được", r"chắc chắn chạy",
]


def run_checker(page: Path):
    """Run check.py on the page, return (fails, warns, passes, output)."""
    checker = Path(__file__).resolve().parent / "check.py"
    r = subprocess.run(
        [sys.executable, str(checker), str(page)],
        capture_output=True, text=True,
    )
    out = r.stdout + r.stderr
    m = re.search(r"(\d+) FAIL, (\d+) WARN, (\d+) PASS", out)
    if not m:
        return None, None, None, out
    return int(m.group(1)), int(m.group(2)), int(m.group(3)), out


def verify(page: Path, report: Path):
    reasons_fail, reasons_warn = [], []
    html = page.read_text(encoding="utf-8")
    md = report.read_text(encoding="utf-8")
    md_low = md.lower()

    # 1. Sections
    for label, pattern in SECTIONS:
        if not re.search(r"^#{1,3}\s+.*(?:" + pattern + r")", md_low, flags=re.I | re.M):
            reasons_fail.append(f"Thiếu heading mục '{label}' trong báo cáo")

    # 2. Checker claim vs reality
    fails, warns, passes, checker_out = run_checker(page)
    claim = re.search(r"(\d+)\s*FAIL,\s*(\d+)\s*WARN,\s*(\d+)\s*PASS", md, flags=re.I)
    if not claim:
        reasons_fail.append("Báo cáo thiếu checker summary đầy đủ (cần '0 FAIL, 0 WARN, N PASS')")
    else:
        claim = tuple(int(claim.group(i)) for i in (1, 2, 3))
        if fails is not None and claim != (fails, warns, passes):
            reasons_fail.append(
                f"Claim không khớp thực tế: báo cáo ghi {claim[0]} FAIL, {claim[1]} WARN, {claim[2]} PASS "
                f"nhưng trang thực tế là {fails} FAIL, {warns} WARN, {passes} PASS"
            )
    if fails is None:
        reasons_fail.append("Không chạy/đọc được checker output — không thể xác minh report")
    if fails is not None and (fails or warns):
        reasons_fail.append(
            f"Trang thực tế chưa đạt zero-warning: {fails} FAIL, {warns} WARN — sửa trang trước"
        )

    # 3. Declared author + content hash (integrity check, not identity proof)
    author = re.search(r"(?:Người/agent thực hiện|Tác giả|Author)\s*:\s*([^\n]+)", md, re.I)
    if not author or not author.group(1).strip() or re.search(r"<.*?>|điền|tên người", author.group(1), re.I):
        reasons_fail.append("Thiếu khai báo người/agent thực hiện")
    hash_match = re.search(r"SHA-256[^\n]*?`?([a-f0-9]{64})`?", md, re.I)
    if not hash_match:
        reasons_fail.append("Thiếu SHA-256 của file trang")
    else:
        actual_hash = hashlib.sha256(page.read_bytes()).hexdigest()
        if hash_match.group(1).lower() != actual_hash:
            reasons_fail.append("SHA-256 không khớp: file trang đã đổi hoặc report gắn nhầm trang")

    # 4. Screenshots
    if "1440" not in md or "390" not in md:
        reasons_fail.append("Báo cáo không nhắc screenshots 1440 + 390")

    # 5. Subjective phrases
    for pat in SUBJECTIVE:
        if re.search(pat, md_low):
            reasons_warn.append(f"Phát hiện câu chủ quan '{pat}' — thay bằng số đo/bằng chứng")

    # 5. Placeholders in report
    placeholder_patterns = [r"\b(?:PLACEHOLDER|TBD|XXX)\b", r"\bTODO\s*:", r"lorem ipsum",
                            r"<(?:your|insert|replace|placeholder|todo|tbd|fill|điền|chèn)[^>\n]{0,80}>",
                            r"\[(?:your|insert|replace|placeholder|todo|tbd|fill|điền|chèn)[^]\n]{0,80}\]", r"…"]
    for pat in placeholder_patterns:
        if re.search(pat, md, flags=re.I if "lorem" in pat.lower() else 0):
            reasons_fail.append(f"Báo cáo chứa placeholder/chỗ trống: {pat}")

    verdict = "ĐẠT" if not reasons_fail and not reasons_warn else "CHƯA ĐẠT"
    return {
        "verdict": verdict,
        "page": str(page),
        "report": str(report),
        "checker": {"fail": fails, "warn": warns, "pass": passes},
        "fail_reasons": reasons_fail,
        "warn_reasons": reasons_warn,
    }


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    as_json = "--json" in sys.argv
    if len(args) < 2:
        print("Usage: python3 verify-report.py <page.html> <report.md> [--json]")
        sys.exit(2)
    page, report = Path(args[0]), Path(args[1])
    if not page.is_file() or not report.is_file():
        print(f"File not found: page={page.is_file()} report={report.is_file()}", file=sys.stderr)
        sys.exit(2)
    result = verify(page, report)
    if as_json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"\n=== Verify report — {result['verdict']} ===\n")
        print(f"Trang:   {result['page']}")
        print(f"Báo cáo: {result['report']}")
        c = result["checker"]
        print(f"Checker thực tế: {c['fail']} FAIL, {c['warn']} WARN, {c['pass']} PASS\n")
        for r in result["fail_reasons"]:
            print(f"[FAIL] {r}")
        for r in result["warn_reasons"]:
            print(f"[WARN] {r}")
        if not result["fail_reasons"] and not result["warn_reasons"]:
            print("[PASS] Mọi kiểm tra đều đạt.")
    sys.exit(0 if result["verdict"] == "ĐẠT" else 1)
