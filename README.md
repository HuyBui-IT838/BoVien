# Bò Viên Nhà Làm — Website quảng cáo & đặt hàng qua Zalo

Website giới thiệu sản phẩm bò viên được xây dựng bằng **React + Vite + Tailwind CSS**, không cần backend/database, sẵn sàng build và deploy trực tiếp lên **Vercel**, **Netlify** hoặc **GitHub Pages**.

## Tính năng có sẵn
- Trang chủ quảng cáo tối ưu chuyển đổi: Hero, thanh cam kết, bộ lọc danh mục, tìm kiếm sản phẩm, Combo nổi bật, quy trình 4 bước, lời mời khách sỉ/quán ăn, đánh giá khách hàng, hỏi đáp (FAQ) và nút Zalo/Hotline nổi.
- Chọn quy cách trọng lượng (`250g` / `500g` / `1kg`) cập nhật giá trực tiếp và cửa sổ xem chi tiết thành phần, bảo quản, mẹo chế biến.
- Giỏ hàng lưu trên trình duyệt (`localStorage`), thanh tiến độ miễn phí giao hàng, form điền thông tin nhận hàng và nút **Sao chép & Gửi đơn qua Zalo** chỉ với 1 bấm.
- Khung ảnh mẫu (placeholder) không phát sinh lỗi 404, sẵn sàng thay ảnh thật bất cứ lúc nào.

## Chạy thử trên máy
```bash
npm install
npm run dev
```

Build bản deploy tĩnh (xuất ra thư mục `dist/`):
```bash
npm run build
npm run preview
```

## Cách chỉnh sửa thông tin & sản phẩm
1. **Thông tin shop, số Zalo, Hotline, địa chỉ, chính sách freeship**: sửa trong `src/config/siteConfig.ts`.
2. **Danh sách sản phẩm, giá, combo, quy trình, đánh giá, FAQ**: sửa trong `src/data/products.ts`.
3. **Thay ảnh thật**:
   - Bỏ file ảnh vào `public/images/` (xem danh sách gợi ý trong `public/images/README.txt`).
   - Điền đường dẫn dạng `'./images/ten-file.jpg'` vào trường `heroImage`, `comboBannerImage` (trong `src/config/siteConfig.ts`) hoặc `image` (trong `src/data/products.ts`).

## Cách deploy nhanh
- **Vercel / Netlify**: Kết nối repo GitHub này → Build command: `npm run build` → Output directory: `dist`.
- **GitHub Pages**: Repo đã có sẵn file `.github/workflows/deploy.yml`. Chỉ cần vào **Settings → Pages → Source: GitHub Actions** và push code lên nhánh `main`.
