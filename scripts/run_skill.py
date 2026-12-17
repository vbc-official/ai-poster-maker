#!/usr/bin/env python3
"""Python CLI runner for ai-poster-maker."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "slug": "ai-poster-maker",
  "title": "AI Poster Maker - Design promotional posters for print and social | Thiết kế poster quảng cáo",
  "description": "Design promotional posters for print and social. Thiết kế poster quảng cáo. Target: Store Owners / Chủ cửa hàng.",
  "prompts": [
    "Chủ cửa hàng cần làm poster khai trương, giảm giá (Flash Sale, Black Friday, Tết, 8/3), ra mắt món/sản phẩm mới hoặc tuyển dụng nhân viên",
    "Cần thiết kế standee đặt trước cửa quán, poster dán kính (A3/A4) hoặc banner đăng Facebook/Zalo/TikTok Shop",
    "Người dùng có thông tin rời rạc (tên sản phẩm, mức giảm, địa chỉ) và cần sắp xếp lại theo thứ tự ưu tiên đọc mắt, chọn màu tương phản và viết prompt tạo ảnh nền/ảnh sản phẩm AI"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
}""")


def build_template() -> Dict[str, str]:
    return {field: "" for field in SKILL_SPEC["requiredFields"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    missing: List[str] = []
    present: List[str] = []
    for field in SKILL_SPEC["requiredFields"]:
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    return {"slug": SKILL_SPEC["slug"], "ready": len(missing) == 0, "present": present, "missing": missing}


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    args = parser.parse_args()
    if args.template:
        Path(args.template).write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return 0
    if args.validate:
        report = validate_payload(json.loads(Path(args.validate).read_text(encoding="utf-8")))
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    print(json.dumps({"slug": SKILL_SPEC["slug"], "title": SKILL_SPEC["title"], "fields": SKILL_SPEC["requiredFields"]}, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
