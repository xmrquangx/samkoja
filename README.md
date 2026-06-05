# samkoja.shop - Landing Page Nước Uống Hồng Sâm Jung Kian

Landing page giới thiệu và bán affiliate các sản phẩm nước uống hồng sâm cao cấp Hàn Quốc của hãng **Jung Kian**:
1. **Nước uống hồng sâm Jung Kian Premium**
2. **Nước uống hồng sâm Pickleball Jung Kian**

Được tối ưu hóa tỷ lệ chuyển đổi (CRO) với form đặt hàng và tư vấn trực tiếp, tích hợp chat Zalo chốt đơn nhanh chóng không qua trang trung gian.

---

## 🛠️ Công nghệ sử dụng
- **Vite** làm công cụ build & bundler siêu nhanh.
- **Tailwind CSS v4** thiết kế giao diện tùy biến tối đa bằng hệ thống `@theme` token thế hệ mới.
- **Vanilla JavaScript** điều khiển hiệu ứng chuyển động, slide, FOMO ticker và liên kết dữ liệu Zalo.

---

## 📂 Cấu trúc dự án
```
samkoja-landing/
├── index.html            # Giao diện chính chứa nội dung chuẩn SEO & Schema markup
├── package.json          # Quản lý thư viện phụ thuộc (Vite, Tailwind v4)
├── vite.config.js        # Cấu hình Vite & plugin Tailwind CSS
├── src/
│   ├── main.js           # Xử lý tương tác: Sticky menu, Spotlight, FOMO ticker, Zalo chốt đơn
│   └── style.css         # Thiết kế hệ màu sắc, bento grid, glassmorphism card & hiệu ứng
└── public/
    └── assets/           # Chứa hình ảnh sản phẩm chính hãng (Premium & Pickleball)
```

---

## 🚀 Hướng dẫn chạy và phát triển nhanh

### 1. Khởi chạy dự án ở chế độ phát triển
Cài đặt thư viện:
```bash
npm install
```

Chạy server dev cục bộ:
```bash
npm run dev
```
Truy cập qua đường dẫn: `http://localhost:3000`

### 2. Biên dịch mã nguồn để triển khai (Deploy)
Khi chạy lệnh sau, Vite sẽ nén và tối ưu hóa toàn bộ mã nguồn vào thư mục `dist/`:
```bash
npm run build
```

Bạn có thể tải toàn bộ thư mục `dist/` lên các dịch vụ hosting tĩnh (Vercel, Netlify, Github Pages, Hostinger...) để website hoạt động trực tuyến với tên miền `samkoja.shop`.

---

## 📞 Hướng dẫn cấu hình thông tin bán hàng
Để đổi số điện thoại Zalo của bạn khi chốt đơn:
1. Mở file `src/main.js`.
2. Tìm dòng chứa số điện thoại:
   ```javascript
   const zaloPhone = '0935579989';
   ```
3. Thay thế bằng số điện thoại đăng ký Zalo của bạn. Khi khách hàng gửi form, hệ thống sẽ mở chat Zalo trực tiếp gửi tin nhắn soạn sẵn kèm đầy đủ thông tin giao nhận hàng của khách.
