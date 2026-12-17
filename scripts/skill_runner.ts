import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
