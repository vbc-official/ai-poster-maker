---
name: ai-poster-maker
description: Thiết kế poster quảng cáo cho cửa hàng và chiến dịch marketing theo chuẩn phân cấp thị giác (Headline -> Hero Visual -> Offer -> Urgency -> CTA/QR), tối ưu bố cục F/Z-pattern và thông số in ấn (A3/A4/Standee) lẫn banner số.
metadata:
  code: "AI-44"
  title: "AI Poster Maker"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Chủ cửa hàng"
  menu_categories: ["Design", "Marketing"]
  version: "1.0.0"
---

# AI Poster Maker - Thiết Kế Poster Quảng Cáo Hiệu Quả

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này giúp chủ cửa hàng và người làm marketing xây dựng bố cục poster quảng cáo thu hút ánh nhìn trong 3 giây đầu tiên, đảm bảo thông điệp khuyến mãi rõ ràng từ khoảng cách xa, sẵn sàng để in ấn hoặc chạy quảng cáo online.

## Khi nào kích hoạt (When to Use)

- Chủ cửa hàng cần làm poster khai trương, giảm giá (Flash Sale, Black Friday, Tết, 8/3), ra mắt món/sản phẩm mới hoặc tuyển dụng nhân viên.
- Cần thiết kế standee đặt trước cửa quán, poster dán kính (A3/A4) hoặc banner đăng Facebook/Zalo/TikTok Shop.
- Người dùng có thông tin rời rạc (tên sản phẩm, mức giảm, địa chỉ) và cần sắp xếp lại theo thứ tự ưu tiên đọc mắt, chọn màu tương phản và viết prompt tạo ảnh nền/ảnh sản phẩm AI.
- Người dùng cần sửa lại poster cũ bị "rối chữ", mờ nhạt hoặc không có điểm nhấn chuyển đổi (CTA/QR).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập nhanh thông tin cốt lõi; nếu thiếu, sử dụng **Smart Defaults** để đề xuất ngay bản hoàn chỉnh:

| Hạng mục | Đầu vào cần thiết | Smart Default (nếu thiếu) |
| :--- | :--- | :--- |
| Mục tiêu & Ngành hàng | Khai trương / Giảm giá / Ra mắt món mới (F&B, Thời trang, Spa...) | Chương trình ưu đãi tại cửa hàng bán lẻ |
| Ưu đãi chính (Hook) | Giảm %, Đồng giá, Mua 1 tặng 1, Quà tặng kèm | Tạo khung `[GIẢM ĐẾN XX% / ƯU ĐÃI ĐẶC BIỆT]` nổi bật |
| Thời hạn (Urgency) | Ngày bắt đầu - kết thúc hoặc số lượng giới hạn | Chèn nhãn `[CHỈ TRONG 3 NGÀY / SỐ LƯỢNG CÓ HẠN]` |
| Kênh hiển thị | In A3/A4, Standee 60×160cm hay Banner Online (1:1, 4:5, 16:9) | Xuất 2 cấu hình: In A3 (297×420mm) & Online 4:5 (1080×1350px) |
| Hành động (CTA) | Địa chỉ quán, Hotline/Zalo, Link/QR đặt hàng | Khối CTA chân trang kèm `[QR Zalo / Google Maps]` |

### Lưu ý theo ngành hàng (Industry Nuances)

- **F&B / Đồ ăn thức uống:** Ưu tiên tông màu ấm kích thích vị giác (Đỏ, Cam, Vàng, Nâu kem), ảnh món ăn cận cảnh có hơi ấm/giọt nước đọng.
- **Thời trang / Mỹ phẩm / Spa:** Ưu tiên khoảng trắng (white space) rộng, bố cục tối giản, tông màu trung tính hoặc pastel sang trọng, giảm bớt nhãn dán giảm giá quá chói.
- **Điện tử / Siêu thị / Khai trương lớn:** Dùng bố cục năng động, chữ in đậm góc nghiêng nhẹ, huy hiệu giá số lớn tương phản mạnh (Vàng - Đỏ hoặc Xanh dương - Trắng).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Thiết lập Phân cấp Thị giác (Visual Hierarchy 5 Tầng):**
   - **Tầng 1 - Headline (Hook):** 3-6 từ mạnh mẽ, cỡ chữ lớn nhất, chiếm 20-25% diện tích phía trên (ví dụ: *KHAI TRƯƠNG RỘN RÀNG*, *MUA 1 TẶNG 1*).
   - **Tầng 2 - Hero Visual:** Ảnh sản phẩm/món ăn/người mẫu sắc nét, chiếm 40-50% khung hình, ánh sáng tách nền rõ.
   - **Tầng 3 - Offer / Price:** Con số ưu đãi (ví dụ: `-50%`, `29K`) dùng màu tương phản cao hoặc đặt trong huy hiệu (badge) nổi bật.
   - **Tầng 4 - Urgency:** Điều kiện áp dụng và thời hạn đặt ngay dưới Offer để thúc đẩy hành động.
   - **Tầng 5 - CTA & Contact:** Tên quán, địa chỉ, hotline, nút kêu gọi (`ĐẶT NGAY`, `GHÉ QUÁN HÔM NAY`) và mã QR đặt gọn ở phần đáy.
2. **Chọn Mô hình Bố cục (F-Pattern vs. Z-Pattern):**
   - **Z-Pattern:** Dùng cho poster ít chữ, tập trung vào 1 ưu đãi lớn và 1 ảnh sản phẩm chính (Mắt đi từ Logo/Headline trên trái → Badge giá trên phải → Ảnh sản phẩm giữa → CTA góc dưới phải).
   - **F-Pattern:** Dùng cho poster có nhiều món/dịch vụ, bảng giá hoặc liệt kê 3-4 quyền lợi (Tiêu đề ngang trên cùng → Danh sách gạch đầu dòng căn trái).
3. **Kiểm tra Độ tương phản & Khả năng đọc từ xa:**
   - Đảm bảo tỷ lệ tương phản chữ/nền cao (chữ trắng/vàng trên nền đỏ/xanh đậm, hoặc chữ đen/nâu đậm trên nền kem/trắng). Tránh đặt chữ mảnh trực tiếp lên ảnh nhiều chi tiết mà không có lớp phủ tối/sáng (overlay).
   - Giới hạn tối đa **2-3 font chữ** và **3 màu chủ đạo** (quy tắc 60-30-10).
   - Với Standee (60×160cm), đặt thông tin quan trọng nhất ở **2/3 phía trên** (tầm mắt người đi bộ từ 1m-1.6m, tránh bị chậu cây hoặc xe cộ che khuất ở phần chân).
4. **Chuẩn hóa Thông số Kỹ thuật (Print vs. Digital):**
   - **In ấn:** A4 (`210×297mm`), A3 (`297×420mm`), Standee (`600×1600mm` hoặc `800×1800mm`). Hệ màu **CMYK**, độ phân giải **300dpi** (Standee khổ lớn tối thiểu 150dpi ở kích thước thật), **bleed 3-5mm**, chuyển toàn bộ font thành đường cong (Outline/Curves) trước khi gửi nhà in.
   - **Digital:** Vuông `1:1` (`1080×1080px`), Dọc `4:5` (`1080×1350px`), Story `9:16` (`1080×1920px`). Hệ màu **RGB**, giữ vùng chữ dưới 20-25% diện tích để tối ưu hiển thị trên feed và tránh bị bóp tương tác quảng cáo.
5. **Viết Prompt Tạo Ảnh Nền / Hero Visual AI:**
   - Tách riêng phần nền/sản phẩm khỏi chữ (`no text, clean space at top and bottom for typography`) để dễ ghép chữ tiếng Việt không bị lỗi dấu.

### Lỗi thường gặp khi làm Poster Cửa hàng

- **Nhồi nhét quá nhiều thông tin:** Đưa cả menu 20 món lên 1 poster A3 khiến chữ nhỏ li ti; giải pháp là chỉ chọn 1-3 món "mồi" (Hero) và đưa phần còn lại vào mã QR Menu.
- **Mất chữ khi in:** Quên vùng bù xén (bleed 3-5mm) hoặc đặt chữ sát mép khiến máy cắt xén mất chữ.
- **Chụp ảnh màn hình để in:** Xuất file RGB 72dpi từ Facebook đem đi in A3/Standee làm ảnh bị vỡ hạt và xỉn màu; luôn xuất riêng bản CMYK 300dpi cho nhà in.
- **Thiếu CTA rõ ràng:** Khách đọc xong thấy đẹp nhưng không biết nhắn tin ở đâu hoặc địa chỉ ở quận nào.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần trả lời phải trình bày đủ 5 khối sau:

1. **Chiến lược Bố cục & Màu sắc:**
   - Chọn Z-Pattern hoặc F-Pattern tùy mật độ thông tin.
   - Mã màu HEX theo quy tắc 60-30-10 (nền - chủ đạo - điểm nhấn).
   - Cặp font chữ tiếng Việt dễ đọc từ xa.
2. **Sơ đồ Khung Poster (Wireframe Text):**
   - Phân bổ chính xác từng dòng chữ vào 5 tầng: `Headline` → `Hero Visual` → `Offer/Price` → `Urgency` → `CTA/QR`.
3. **Nội dung Copywriting sẵn dùng:**
   - 2 phương án Headline ngắn gọn đánh trúng tâm lý khách hàng.
   - Lời kêu gọi hành động (CTA) kèm thông tin địa chỉ, hotline.
4. **Thông số Xuất file Kỹ thuật:**
   - Bản in: A4/A3 (`CMYK`, `300dpi`, `bleed 3mm`) hoặc Standee `60×160cm` (`CMYK`, `150dpi`).
   - Bản số: `1:1` (`1080×1080px`), `4:5` (`1080×1350px`), `9:16` (`1080×1920px`), hệ màu `RGB`.
5. **Prompt AI tạo ảnh sản phẩm/nền:**
   - Sẵn sàng chạy trên các công cụ tạo ảnh AI, chừa vùng trống đặt chữ.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Đối chiếu với các mẫu trong [references/templates.md](./references/templates.md) trước khi hoàn tất và xác nhận:

- [ ] Tuân thủ đúng thứ tự 5 tầng thị giác; người xem hiểu ngay ưu đãi trong 3 giây đầu.
- [ ] Có yếu tố tạo sự khẩn trương (Urgency) và lời kêu gọi hành động (CTA) cụ thể kèm địa chỉ/QR.
- [ ] Bảng màu tương phản cao, không quá 3 màu chính và không quá 3 kiểu font.
- [ ] Ghi rõ thông số CMYK 300dpi + bleed cho bản in (A3/A4/Standee) và RGB cho bản Digital.
- [ ] Prompt AI không yêu cầu AI tự vẽ chữ tiếng Việt phức tạp mà chừa khoảng trống sạch để đặt chữ.
- [ ] Nếu là Standee, phần thông tin chính nằm gọn trong 2/3 phía trên, không bị dồn xuống sát mép dưới.
- [ ] Với bản Digital chạy quảng cáo, mật độ chữ không che lấp sản phẩm chính và đọc rõ trên màn hình điện thoại.
- [ ] Đã nhắc người dùng chuyển font thành đường cong (Outline/Curves) trước khi gửi file PDF cho nhà in.
