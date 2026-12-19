import type { FaqItem, Product, ProductCategoryId, Review } from '../types';

export const PRODUCT_CATEGORIES: { id: ProductCategoryId; label: string }[] = [
  { id: 'all', label: 'Tất cả sản phẩm' },
  { id: 'bo-vien-gan', label: 'Bò viên gân' },
  { id: 'bo-vien-nac', label: 'Bò viên nạc' },
  { id: 'combo', label: 'Combo tiết kiệm' },
  { id: 'an-kem', label: 'Nước dùng & Kèm' },
];

/**
 * DANH SÁCH SẢN PHẨM MẪU — Sửa tên, giá, mô tả và đường dẫn ảnh tại đây.
 * Ví dụ khi đã có ảnh thật trong `public/images/bo-vien-gan.jpg`:
 *   image: './images/bo-vien-gan.jpg'
 */
export const PRODUCTS: Product[] = [
  {
    id: 'bo-vien-gan-dac-biet',
    name: 'Bò Viên Gân Đặc Biệt',
    category: 'bo-vien-gan',
    badge: 'Bán chạy nhất',
    shortDesc:
      'Tỷ lệ gân bò giòn sần sật vừa miệng, vị thịt ngọt đậm đà, phù hợp nấu phở, hủ tiếu hoặc nhúng lẩu.',
    fullDesc:
      'Sản phẩm chủ lực của xưởng: thịt đùi bò tươi xay lạnh cùng gân bò làm sạch kỹ, nêm gia vị truyền thống vừa ăn. Khi nấu lên viên nở đều, bề mặt săn chắc, cắn vào nghe rõ độ giòn tự nhiên mà không bị bở.',
    image: '',
    placeholderFile: 'public/images/bo-vien-gan.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Thịt bò tươi (78%), gân bò tươi (15%), tỏi, tiêu sọ, nước mắm nhĩ, gia vị tự nhiên.',
    storage: 'Ngăn mát: 4–5 ngày (túi kín) • Ngăn đông: 3 tháng kể từ ngày đóng gói.',
    cookingTip:
      'Rã đông tự nhiên 10 phút trước khi nấu. Thả vào nước dùng đang sôi lăn tăn khoảng 3–4 phút để giữ độ ngọt và giòn.',
    variants: [
      { id: '250g', label: 'Gói 250g', price: 65000 },
      { id: '500g', label: 'Gói 500g', price: 125000, compareAtPrice: 135000 },
      { id: '1kg', label: 'Túi 1kg', price: 240000, compareAtPrice: 260000 },
    ],
  },
  {
    id: 'bo-vien-gan-cay',
    name: 'Bò Viên Gân Tiêu Sọ Cay',
    category: 'bo-vien-gan',
    badge: 'Mới',
    shortDesc:
      'Thơm nồng tiêu sọ giã dập kết hợp gân bò giòn, hợp ăn vặt chiên giòn hoặc thả lẩu cay.',
    fullDesc:
      'Phiên bản đậm đà dành cho tín đồ thích vị cay ấm tự nhiên của tiêu sọ nguyên hạt giã vừa. Rất hợp để xiên nướng, chiên nồi chiên không dầu hoặc ăn cùng sa tế nhà làm.',
    image: '',
    placeholderFile: 'public/images/bo-vien-tieu-so.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Thịt bò tươi, gân bò, tiêu sọ giã dập, tỏi phi, gia vị truyền thống.',
    storage: 'Ngăn mát: 4–5 ngày • Ngăn đông: 3 tháng.',
    cookingTip:
      'Chiên bằng nồi chiên không dầu 180°C trong 6–8 phút, lắc đều giữa giờ để vỏ ngoài xém nhẹ thơm lừng.',
    variants: [
      { id: '250g', label: 'Gói 250g', price: 69000 },
      { id: '500g', label: 'Gói 500g', price: 132000, compareAtPrice: 145000 },
      { id: '1kg', label: 'Túi 1kg', price: 255000, compareAtPrice: 275000 },
    ],
  },
  {
    id: 'bo-vien-nac-min',
    name: 'Bò Viên Nạc Mịn Truyền Thống',
    category: 'bo-vien-nac',
    badge: 'Cho bé yêu',
    shortDesc:
      'Mềm mịn, ít gân, vị thanh ngọt tự nhiên — rất được các bé và người lớn tuổi yêu thích.',
    fullDesc:
      'Sử dụng phần thịt nạc bò lọc bỏ gân sơ, quết đều tay ở nhiệt độ lạnh để tạo độ dẻo dai tự nhiên không cần phụ gia. Nấu canh rau, súp, mì gói hay cháo sáng đều tiện.',
    image: '',
    placeholderFile: 'public/images/bo-vien-nac.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Thịt nạc bò tươi (88%), tiêu nhẹ, tỏi, nước mắm truyền thống, gia vị.',
    storage: 'Ngăn mát: 4–5 ngày • Ngăn đông: 3 tháng.',
    cookingTip:
      'Cắt đôi hoặc khứa chữ thập để viên bò thấm nhanh hơn khi nấu canh, phở hoặc mì ăn liền.',
    variants: [
      { id: '250g', label: 'Gói 250g', price: 62000 },
      { id: '500g', label: 'Gói 500g', price: 118000, compareAtPrice: 128000 },
      { id: '1kg', label: 'Túi 1kg', price: 228000, compareAtPrice: 245000 },
    ],
  },
  {
    id: 'bo-vien-pho-mai',
    name: 'Bò Viên Nhân Phô Mai Kéo Sợi',
    category: 'bo-vien-nac',
    badge: 'Hot',
    shortDesc:
      'Vỏ bò viên nạc đậm đà bọc nhân phô mai béo ngậy tan chảy, hấp dẫn cho cả nhà cuối tuần.',
    fullDesc:
      'Mỗi viên bò được bọc nhân phô mai mozzarella nguyên khối ở giữa. Khi hấp nóng, thả lẩu hoặc chiên giòn, lớp phô mai kéo sợi béo thơm hòa quyện vị thịt bò tươi.',
    image: '',
    placeholderFile: 'public/images/bo-vien-pho-mai.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Thịt nạc bò tươi, phô mai mozzarella, tiêu, tỏi, gia vị tự nhiên.',
    storage: 'Ngăn đông: 2 tháng • Ngăn mát: 3 ngày.',
    cookingTip:
      'Nên nấu ngập nước hoặc chiên vừa lửa 4–5 phút, tránh đun quá lâu để giữ nhân phô mai béo mịn bên trong.',
    variants: [
      { id: '300g', label: 'Hộp 300g (≈12 viên)', price: 89000 },
      { id: '500g', label: 'Hộp 500g (≈20 viên)', price: 142000, compareAtPrice: 155000 },
    ],
  },
  {
    id: 'combo-lau-gia-dinh',
    name: 'Combo Lẩu Gia Đình (4–5 Người)',
    category: 'combo',
    badge: 'Tiết kiệm 35K',
    shortDesc:
      'Gồm 500g bò viên gân + 500g bò viên nạc + 1 hũ sa tế ớt tỏi + 1 gói cốt nước dùng bò.',
    fullDesc:
      'Giải pháp gọn nhẹ cho bữa lẩu cuối tuần tại nhà. Chỉ cần đun nước sôi, hòa gói cốt lẩu, thêm rau nấm và thả bò viên là cả gia đình có ngay nồi lẩu thơm ngon chuẩn vị quán.',
    image: '',
    placeholderFile: 'public/images/combo-lau.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Bò viên gân 500g, bò viên nạc 500g, sa tế ớt tỏi nhà làm 120g, cốt lẩu bò 100g.',
    storage: 'Bảo quản lạnh từng gói riêng theo hướng dẫn trên bao bì.',
    cookingTip:
      'Đun 2–2.5 lít nước với gói cốt lẩu, thêm sả đập dập và hành tây nướng để nồi nước dùng thơm sâu hơn.',
    variants: [
      { id: 'combo-std', label: 'Set 1kg + Kèm đủ vị', price: 265000, compareAtPrice: 300000 },
      { id: 'combo-big', label: 'Set 2kg + Kèm đôi', price: 510000, compareAtPrice: 585000 },
    ],
  },
  {
    id: 'sa-te-tuong-den',
    name: 'Sa Tế Ớt Tỏi & Tương Đen Chấm',
    category: 'an-kem',
    shortDesc:
      'Cặp đôi nước chấm pha sẵn theo vị truyền thống Nam Bộ, thơm cay vừa miệng không bị gắt.',
    fullDesc:
      'Sa tế phi từ sả, tỏi và ớt tươi tạo độ thơm đặc trưng khi ăn cùng phở, hủ tiếu và lẩu. Tương đen sánh mịn dịu ngọt, pha sẵn để chấm bò viên luộc ngay.',
    image: '',
    placeholderFile: 'public/images/nuoc-cham.jpg',
    placeholderRatio: '4:3 • Gợi ý 800×600px',
    ingredients: 'Ớt tươi, sả, tỏi phi, dầu thực vật, tương đen lên men truyền thống.',
    storage: 'Nhiệt độ phòng nơi thoáng mát hoặc ngăn mát sau khi mở nắp (dùng tốt trong 2 tháng).',
    cookingTip:
      'Trộn 1 muỗng tương đen + 1/2 muỗng tương ớt + vài giọt sa tế và chanh tươi để có chén chấm bò viên cực cuốn.',
    variants: [
      { id: 'set-2', label: 'Combo 2 hũ nhỏ', price: 39000 },
      { id: 'set-large', label: 'Combo 2 hũ lớn', price: 69000, compareAtPrice: 78000 },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Chọn thịt bò tươi lúc sáng sớm',
    desc: 'Thịt đùi và gân bò được nhập trực tiếp mỗi ngày, kiểm tra độ tươi, mùi vị và lọc sạch mỡ thừa kỹ càng.',
  },
  {
    step: '02',
    title: 'Quết lạnh giữ độ giòn tự nhiên',
    desc: 'Thịt được xay và quết trong môi trường giữ lạnh cùng gia vị truyền thống để viên bò dai giòn không cần hàn the.',
  },
  {
    step: '03',
    title: 'Tạo viên & hấp chín sơ chuẩn nhiệt',
    desc: 'Mỗi mẻ viên đều kích thước, hấp giữ ngọt nước rồi làm nguội nhanh giúp bảo toàn cấu trúc thịt săn chắc.',
  },
  {
    step: '04',
    title: 'Hút chân không & giao lạnh tận nơi',
    desc: 'Đóng gói kín sạch theo trọng lượng 250g/500g/1kg, kèm túi đá gel giữ lạnh khi giao xa hoặc gửi tỉnh.',
  },
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Chị Lan Anh',
    role: 'Khách gia đình • Bình Thạnh',
    rating: 5,
    comment:
      'Bò viên gân ăn rõ vị thịt bò chứ không bị bột như ngoài chợ. Bé nhà mình thích loại nạc mịn, sáng nấu mì chỉ mất 5 phút là xong.',
    tag: 'Mua Bò Viên Gân 1kg',
  },
  {
    id: 'r2',
    name: 'Anh Minh Tuấn',
    role: 'Chủ quán hủ tiếu • Thủ Đức',
    rating: 5,
    comment:
      'Lấy sỉ gần 6 tháng nay, mẻ nào cũng đều tay, nước lèo trong không bị đục. Giao hàng sáng sớm đúng giờ để kịp bán ca đầu.',
    tag: 'Khách sỉ quán ăn',
  },
  {
    id: 'r3',
    name: 'Chị Ngọc Trâm',
    role: 'Khách mua combo • Gò Vấp',
    rating: 5,
    comment:
      'Cuối tuần đặt Combo Lẩu 1kg về ăn vừa vặn 4 người. Gói hút chân không rất sạch, sa tế ớt tỏi thơm cay vừa miệng.',
    tag: 'Mua Combo Lẩu',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bò viên bảo quản được bao lâu khi mua về?',
    answer:
      'Sản phẩm đã đóng gói hút chân không sạch sẽ. Nếu để ngăn mát tủ lạnh (0–4°C) dùng ngon nhất trong 4–5 ngày; để ngăn đông (-18°C) bảo quản được 3 tháng kể từ ngày sản xuất.',
  },
  {
    question: 'Shop có giao hàng nhanh trong ngày và gửi đi tỉnh không?',
    answer:
      'Nội thành có thể giao nhanh trong khoảng 2 giờ hoặc hẹn khung giờ bạn mong muốn. Với khách ở tỉnh, shop đóng thùng xốp kèm đá gel giữ lạnh gửi chành xe hoặc đơn vị vận chuyển nhanh.',
  },
  {
    question: 'Mình muốn đặt hàng thì thanh toán như thế nào?',
    answer:
      'Bạn chỉ cần chọn sản phẩm vào giỏ, điền thông tin ngắn và nhấn "Gửi đơn qua Zalo". Shop xác nhận đơn, báo phí ship chính xác rồi bạn chọn thanh toán khi nhận hàng (COD) hoặc chuyển khoản VietQR.',
  },
  {
    question: 'Quán ăn muốn lấy sỉ có hỗ trợ mẫu thử không?',
    answer:
      'Có. Với quán phở, hủ tiếu, bún bò hoặc quán lẩu lấy từ 5kg/lần trở lên, shop luôn có giá xưởng ưu đãi và hỗ trợ gửi mẫu thử để bạn kiểm tra độ giòn, vị nêm trước khi nhập đều.',
  },
  {
    question: 'Bò viên có chứa hàn the hay chất bảo quản không?',
    answer:
      'Cam kết không sử dụng hàn the, phẩm màu hoặc chất bảo quản. Độ giòn dai đến từ thịt bò tươi quết lạnh đúng kỹ thuật và quy trình cấp đông bảo quản an toàn.',
  },
];
