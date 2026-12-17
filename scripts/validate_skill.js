#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
