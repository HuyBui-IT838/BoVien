/**
 * FILE CẤU HÌNH TRUNG TÂM — CHỈ CẦN SỬA FILE NÀY ĐỂ ĐỔI THÔNG TIN SHOP
 *
 * Mẹo thay ảnh:
 * 1. Bỏ file ảnh thật vào thư mục `public/images/` (ví dụ: `public/images/hero-bo-vien.jpg`)
 * 2. Điền đường dẫn `'./images/hero-bo-vien.jpg'` vào trường `heroImage` (hoặc `image` trong `src/data/products.ts`)
 * 3. Nếu để trống `''`, web sẽ hiển thị khung ảnh mẫu sạch sẽ kèm tên file gợi ý.
 */

export const SITE_CONFIG = {
  brandName: 'Bò Viên Nhà Làm',
  brandTagline: 'Xưởng Bò Viên Tươi Truyền Thống',
  announcement:
    'Miễn phí giao hàng nội thành cho đơn từ 350.000đ • Mẻ mới ra lò mỗi sáng 6:00',

  // Liên hệ & Chốt đơn (thay bằng số thật của bạn, viết liền không dấu cách)
  phoneDisplay: '0900 123 456',
  phoneRaw: '0900123456',
  zaloPhone: '0900123456',
  facebookUrl: 'https://facebook.com',
  address: '123 Đường Mẫu, Quận Bình Thạnh, TP. Hồ Chí Minh',
  openingHours: '06:30 – 20:30 (Thứ 2 – Chủ Nhật)',
  deliveryAreas: 'Giao nhanh 2h nội thành TP.HCM • Đóng thùng xốp giữ lạnh gửi đi tỉnh',

  // Chính sách giao hàng (dùng trong giỏ hàng)
  freeShippingThreshold: 350000,
  standardShippingNote: 'Phí ship xác nhận theo khu vực khi chốt đơn Zalo',

  // Ảnh banner trang chủ (để trống '' để hiện khung ảnh mẫu)
  heroImage: '',
  heroPlaceholderFile: 'public/images/hero-bo-vien.jpg',

  // Ảnh combo nổi bật
  comboBannerImage: '',
  comboPlaceholderFile: 'public/images/combo-lau.jpg',

  // Nội dung Hero
  hero: {
    eyebrow: 'Làm mới mỗi sáng • Không hàn the',
    titleLine1: 'Bò viên gân tươi,',
    titleHighlight: 'giòn dai ngọt thịt',
    description:
      'Quết từ 100% thịt bò tươi chọn lọc mỗi sáng, không pha bột nhiều, không chất bảo quản. Đóng gói hút chân không sạch sẽ — tiện cho bữa sáng phở, hủ tiếu và nồi lẩu gia đình.',
    stats: [
      { value: '100%', label: 'Thịt bò tươi mới' },
      { value: '2 Giờ', label: 'Giao nhanh nội thành' },
      { value: '0%', label: 'Hàn the & phẩm màu' },
    ],
  },

  // Khung giờ giao gợi ý trong form giỏ hàng
  deliverySlots: [
    'Giao ngay (trong 2 giờ)',
    'Sáng (08:00 – 11:30)',
    'Chiều (13:30 – 17:00)',
    'Tối (17:30 – 20:00)',
  ],

  // Chính sách sỉ
  wholesale: {
    title: 'Cung cấp giá sỉ cho quán phở, hủ tiếu, lẩu & đại lý',
    description:
      'Chiết khấu tốt từ 5kg/ngày, nhận làm kích cỡ viên và độ giòn gân theo công thức riêng của quán. Giao đều mỗi sáng, hóa đơn chứng từ đầy đủ.',
    highlights: [
      'Giá xưởng tận gốc từ 5kg',
      'Ổn định chất lượng giữa các mẻ',
      'Hỗ trợ mẫu thử cho quán mới',
    ],
  },
};
