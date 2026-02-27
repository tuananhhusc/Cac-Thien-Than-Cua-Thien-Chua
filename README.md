# Thần Học Về Các Thiên Thần Của Thiên Chúa

**Các Thiên Thần Của Thiên Chúa** (Theology of Angels of God) là một dự án web nghiên cứu thần học chuyên sâu, tập trung vào bản thể học, phẩm trật, sứ mạng và ảnh hưởng của các thiên thần trong đời sống đức tin Công giáo. 

Giao diện trang web được thiết kế theo phong cách tối giản hàn lâm (minimalist academic), lấy cảm hứng từ các bản thảo kinh viện cổ điển kết hợp với công nghệ web hiện đại, mang lại cho người đọc một trải nghiệm trực quan trang nghiêm, sâu sắc và dễ theo dõi.

---

## 📖 Tổng Quan Nội Dung
Bài báo cáo thần học được cấu trúc dựa trên nền tảng giáo lý Công giáo truyền thống và các tác phẩm kinh điển của **Thánh Tôma Aquinô** (Summa Theologica), **Pseudo-Dionysius the Areopagite** (De Coelesti Hierarchia), cùng các văn kiện công đồng (Lateran IV, Vatican II).

Nội dung chính bao gồm:
1. **Dẫn Nhập:** Mầu nhiệm thụ tạo thuần linh trong trật tự hữu thể học.
2. **Sự Sa Ngã:** Động thái của ma quỷ và sự lựa chọn "*Non Serviam*".
3. **Phẩm Trật:** 9 phẩm thiên thần theo phân loại của Pseudo-Dionysius.
4. **Các Tổng Lãnh Thiên Thần:** Vai trò cốt lõi của Micae, Gabriel và Raphael.
5. **Thiên Thần Bản Mệnh:** Mạng lưới quan phòng vi mô của Thiên Chúa.
6. **Biểu Tượng & Nghệ Thuật:** Hình ảnh thiên thần qua các thời kỳ Phục Hưng.

---

## 🛠 Công Nghệ Sử Dụng (Tech Stack)
Dự án được xây dựng hoàn toàn trên hệ sinh thái React/Next.js hiện đại để đảm bảo hiệu suất tối đa (SEO, tốc độ tải trang) và khả năng mở rộng.

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography:** 
  - `Cormorant Garamond`: Phông chữ serif cổ điển dùng cho các tiêu đề chính, mang đậm tính thần học giáo khoa và hỗ trợ tiếng Việt xuất sắc.
  - `Lora`: Phông chữ serif hiện đại dùng cho nội dung văn bản chính, tối ưu hóa trải nghiệm đọc các bài tiểu luận dài.
- **Icons:** SVG tùy chỉnh kết hợp với hệ biểu tượng thánh giá cổ điển (IHS, ❖).

---

## 🎨 Điểm Nhấn Thiết Kế (UI/UX)
- **Bảng màu Hàn Lâm (Academic Palette):** Kết hợp nền giấy da giả cổ (Parchment: `#FDFBF7`) với tông màu Đỏ sậm (Burgundy: `#6B1D2A`) và điểm xuyết Vàng kim (Antique Gold) tạo sự trang trọng của nghệ thuật thánh.
- **Thanh Mục Lục Dạng Index (Academic TOC):** Theo dõi tiến độ bài đọc qua thanh cuộn dính (sticky scroll) đính chữ số La Mã, hoạt động linh hoạt (Drawer) trên thiết bị di động.
- **Trích dẫn APA (Hanging Indent):** Hệ thống tài liệu tham khảo được format chuẩn học thuật, tự động căn lề treo cho các tài liệu tham khảo dài.
- **Trang trí Văn bản (Text Ornamentation):** Sử dụng các thẻ Drop Cap, Blockquote cách điệu với viền vàng kim loại nhằm chia cắt các ý tưởng thần học mật độ cao.

---

## 📂 Kiến Trúc Thư Mục (Folder Structure)

```text
d:\thienthan
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css          # Chứa toàn bộ token màu sắc, typography và CSS Custom styles (Drop caps, table, citation)
│   │   ├── layout.tsx           # Config metadata (SEO), khởi tạo font Google Fonts (Cormorant, Lora)
│   │   └── page.tsx             # Trang chính (Assembled page layout)
│   │
│   ├── components/
│   │   ├── Header.tsx           # Tiêu đề chính với hiệu ứng bóng mờ thánh giá
│   │   ├── TableOfContents.tsx  # Component Client (Interactive TOC tracking scroll offset)
│   │   ├── ArticleBody.tsx      # Nội dung chi tiết của bản báo cáo thần học (Text, Table)
│   │   └── Footer.tsx           # Chân trang với biểu tượng IHS chuẩn Công giáo
│
├── public/                      # Chứa tài nguyên tĩnh (nếu có)
├── tailwind.config.ts           # Cấu hình Tailwind (v4)
├── tsconfig.json                # Cấu hình TypeScript
└── package.json                 # Quản lý dependencies
```

---

## 🚀 Hướng Dẫn Cài Đặt (Getting Started)

Nếu bạn muốn chạy thử dự án này trên môi trường local, hãy làm theo các bước sau:

**1. Clone kho lưu trữ (nếu đã kết nối Git) hoặc tải source code về máy.**

**2. Cài đặt các gói phụ thuộc (Dependencies):**
Mở terminal tại thư mục gốc `d:\thienthan` và chạy:
```bash
npm install
```

**3. Khởi chạy máy chủ phát triển (Development Server):**
```bash
npm run dev
```

**4. Xem kết quả:**
Mở trình duyệt và truy cập vào [http://localhost:3000](http://localhost:3000).

---

## 📜 Giấy Phép (License)
Dự án được tạo ra với mục đích giáo dục, tôn giáo và phi thương mại. Bản quyền bài viết thuộc về các tác giả và Hội Đồng Giám Mục Việt Nam như đã trích dẫn trong phần Tài Liệu Tham Khảo.

**Ad Maiorem Dei Gloriam (Để Thiên Chúa Được Vinh Danh Hơn)**
