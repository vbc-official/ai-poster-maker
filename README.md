# AI Poster Maker

> **EN:** Design promotional posters for print and social | **VI:** Thiết kế poster quảng cáo
> **Target Users / Đối tượng:** Store Owners / Chủ cửa hàng | **Group:** Dễ lan truyền | **Categories:** `Design, Marketing`

Design promotional posters for print and social. Thiết kế poster quảng cáo.

---

## When to Use / Khi nào sử dụng

- Chủ cửa hàng cần làm poster khai trương, giảm giá (Flash Sale, Black Friday, Tết, 8/3), ra mắt món/sản phẩm mới hoặc tuyển dụng nhân viên.
- Cần thiết kế standee đặt trước cửa quán, poster dán kính (A3/A4) hoặc banner đăng Facebook/Zalo/TikTok Shop.
- Người dùng có thông tin rời rạc (tên sản phẩm, mức giảm, địa chỉ) và cần sắp xếp lại theo thứ tự ưu tiên đọc mắt, chọn màu tương phản và viết prompt tạo ảnh nền/ảnh sản phẩm AI.
- Người dùng cần sửa lại poster cũ bị "rối chữ", mờ nhạt hoặc không có điểm nhấn chuyển đổi (CTA/QR).

## Workflow / Quy trình thực hiện

1. Lỗi thường gặp khi làm Poster Cửa hàng

## Inside This Skill / Tài liệu bên trong

- [skills/ai-poster-maker/SKILL.md](./skills/ai-poster-maker/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-poster-maker/references/templates.md](./skills/ai-poster-maker/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-poster-maker.git
```

### Antigravity (Plugin)
Copy `ai-poster-maker/` into your plugins directory / Chép thư mục `ai-poster-maker/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-poster-maker\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-poster-maker/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-poster-maker/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-poster-maker/SKILL.md` and bilingual templates in `skills/ai-poster-maker/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Chủ cửa hàng cần làm poster khai trương, giảm giá (Flash Sale, Black Friday, Tết, 8/3), ra mắt món/sản phẩm mới hoặc tuyển dụng nhân viên"*
- *"Cần thiết kế standee đặt trước cửa quán, poster dán kính (A3/A4) hoặc banner đăng Facebook/Zalo/TikTok Shop"*
- *"Người dùng có thông tin rời rạc (tên sản phẩm, mức giảm, địa chỉ) và cần sắp xếp lại theo thứ tự ưu tiên đọc mắt, chọn màu tương phản và viết prompt tạo ảnh nền/ảnh sản phẩm AI"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
