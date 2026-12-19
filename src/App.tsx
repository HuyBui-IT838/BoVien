import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  PackageCheck,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { FloatingContact } from './components/FloatingContact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { SITE_CONFIG } from './config/siteConfig';
import {
  FAQ_ITEMS,
  PROCESS_STEPS,
  PRODUCT_CATEGORIES,
  PRODUCTS,
  SAMPLE_REVIEWS,
} from './data/products';
import type { CartItem, Product, ProductCategoryId, ProductVariant } from './types';
import { formatVnd } from './utils/format';

const CART_STORAGE_KEY = 'bo_vien_cart_v1';

const TRUST_BADGES = [
  {
    icon: Sparkles,
    title: 'Làm mới mỗi sáng',
    desc: 'Thịt bò tươi nhập sớm, xay quết và hấp chín trong ngày.',
  },
  {
    icon: ShieldCheck,
    title: 'Không hàn the',
    desc: 'Nói không với phẩm màu và chất bảo quản độc hại.',
  },
  {
    icon: PackageCheck,
    title: 'Hút chân không sạch',
    desc: 'Đóng gói kín chuẩn 250g / 500g / 1kg tiện bảo quản.',
  },
  {
    icon: Truck,
    title: 'Giao lạnh nhanh chóng',
    desc: 'Ship hỏa tốc nội thành và đóng thùng xốp gửi đi tỉnh.',
  },
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalState, setModalState] = useState<{
    product: Product | null;
    variant: ProductVariant | null;
  }>({ product: null, variant: null });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchCategory =
        selectedCategory === 'all' || product.category === selectedCategory;
      const matchQuery =
        !normalized ||
        product.name.toLowerCase().includes(normalized) ||
        product.shortDesc.toLowerCase().includes(normalized);
      return matchCategory && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredCombo = useMemo(
    () => PRODUCTS.find((p) => p.category === 'combo') ?? PRODUCTS[0],
    []
  );

  function showToast(message: string) {
    setToast(message);
  }

  function handleAddToCart(product: Product, variant: ProductVariant) {
    const key = `${product.id}__${variant.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantId: variant.id,
          productName: product.name,
          variantLabel: variant.label,
          price: variant.price,
          quantity: 1,
          placeholderFile: product.placeholderFile,
          image: product.image,
        },
      ];
    });
    showToast(`Đã thêm ${product.name} (${variant.label}) vào giỏ hàng`);
  }

  function handleUpdateQty(key: string, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleRemoveItem(key: string) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function handleClearCart() {
    setCart([]);
    showToast('Đã xóa toàn bộ sản phẩm trong giỏ hàng');
  }

  return (
    <div id="top" className="min-h-screen bg-[#FFFDF9] text-[#1F1814]">
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* 1. HERO SECTION */}
        <section className="relative overflow-hidden border-b border-[#EFE4D6] bg-gradient-to-b from-[#FAF3E8] to-[#FFFDF9]">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C7A3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#92400E] shadow-2xs">
                <Award className="h-3.5 w-3.5 text-[#B91C1C]" />
                {SITE_CONFIG.hero.eyebrow}
              </span>

              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.15] tracking-tight text-[#1F1814] sm:text-5xl lg:text-[54px]">
                {SITE_CONFIG.hero.titleLine1}
                <br />
                <span className="italic text-[#B91C1C]">
                  {SITE_CONFIG.hero.titleHighlight}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5C4D44] sm:text-lg">
                {SITE_CONFIG.hero.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#san-pham"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-[#B91C1C]/20 transition-all hover:bg-[#8F1414]"
                >
                  Đặt mua ngay
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={`https://zalo.me/${SITE_CONFIG.zaloPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0068FF]/30 bg-white px-6 py-3.5 text-sm font-bold text-[#0068FF] shadow-2xs transition-colors hover:bg-[#0068FF] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat Zalo tư vấn
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E8D9C7] pt-6 sm:max-w-lg">
                {SITE_CONFIG.hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-2xl font-extrabold text-[#B91C1C] sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs font-medium text-[#66584F] sm:text-sm">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Khung ảnh Hero */}
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#E5D3BE] bg-white shadow-xl">
                <MediaFrame
                  src={SITE_CONFIG.heroImage}
                  alt="Bò viên gân tươi nhà làm"
                  placeholderFile={SITE_CONFIG.heroPlaceholderFile}
                  caption="Ảnh bìa chính: Tô hủ tiếu / bò viên nóng hổi"
                  ratioLabel="Tỷ lệ 4:3 • Gợi ý 1200×900px"
                />
              </div>

              {/* Thẻ nổi tạo điểm nhấn */}
              <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:flex-nowrap">
                <div className="flex items-center gap-2.5 rounded-2xl border border-[#EADFD1] bg-white px-4 py-3 shadow-lg sm:absolute sm:-bottom-5 sm:left-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309]">
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[#1F1814]">4.9 / 5 Đánh giá</p>
                    <p className="text-[11px] text-[#7A6355]">Khách gia đình & quán ăn</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 rounded-2xl border border-[#EADFD1] bg-white px-4 py-3 shadow-lg sm:absolute sm:-top-5 sm:right-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FEF2F2] text-[#B91C1C]">
                    <PackageCheck className="h-4 w-4" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-[#1F1814]">Hút chân không</p>
                    <p className="text-[11px] text-[#7A6355]">Đóng gói sạch 250g – 1kg</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. TRUST BADGES */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_BADGES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#EFE4D6] bg-white p-5 shadow-2xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#B91C1C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#1F1814]">{item.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#66584F]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. DANH MỤC & SẢN PHẨM */}
        <section
          id="san-pham"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
                Thực đơn & Bảng giá
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1F1814] sm:text-4xl">
                Chọn loại bò viên bạn thích
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#66584F] sm:text-base">
                Chọn nhanh trọng lượng 250g, 500g hoặc 1kg — thêm vào giỏ và gửi đơn
                qua Zalo chỉ trong một bước.
              </p>
            </div>

            {/* Tìm kiếm */}
            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9A887B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bò viên gân, phô mai..."
                className="w-full rounded-full border border-[#E2D3C1] bg-white py-2.5 pr-4 pl-10 text-sm text-[#1F1814] placeholder:text-[#A39284] focus:border-[#B91C1C] focus:outline-none"
              />
            </div>
          </div>

          {/* Bộ lọc danh mục */}
          <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
            {PRODUCT_CATEGORIES.map((category) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#B91C1C] bg-[#B91C1C] text-white shadow-xs'
                      : 'border-[#E5D7C6] bg-white text-[#4F4037] hover:border-[#B91C1C] hover:text-[#B91C1C]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Lưới sản phẩm */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-dashed border-[#D8C5B0] bg-[#FAF4EB] p-12 text-center">
              <p className="text-base font-bold text-[#1F1814]">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <p className="mt-1 text-sm text-[#66584F]">
                Hãy thử từ khóa khác hoặc bấm xem tất cả sản phẩm.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full bg-[#B91C1C] px-5 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onViewDetail={(p, v) => setModalState({ product: p, variant: v })}
                />
              ))}
            </div>
          )}
        </section>

        {/* 4. COMBO NỔI BẬT */}
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#442C24] bg-[#241713] text-[#FFF7ED] shadow-xl">
            <div className="grid items-center gap-0 lg:grid-cols-12">
              <div className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
                <span className="inline-block rounded-full bg-[#F59E0B]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                  Gợi ý tiết kiệm cuối tuần
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {featuredCombo.name}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E3D1C1] sm:text-base">
                  {featuredCombo.fullDesc}
                </p>

                <ul className="mt-5 grid gap-2 text-sm text-[#F3E5D7] sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                    500g bò viên gân đặc biệt
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                    500g bò viên nạc mịn
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                    1 hũ sa tế ớt tỏi nhà làm
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FBBF24]" />
                    1 gói cốt nước lẩu bò tiện lợi
                  </li>
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <div>
                    <p className="text-xs text-[#CDBBAE]">Giá ưu đãi chỉ còn</p>
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-3xl font-extrabold text-[#FDE68A]">
                        {formatVnd(featuredCombo.variants[0].price)}
                      </span>
                      {featuredCombo.variants[0].compareAtPrice && (
                        <span className="text-sm text-[#A99384] line-through">
                          {formatVnd(featuredCombo.variants[0].compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleAddToCart(featuredCombo, featuredCombo.variants[0]);
                      setIsCartOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#DC2626] cursor-pointer"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Thêm Combo vào giỏ
                  </button>
                </div>
              </div>

              <div className="aspect-[4/3] w-full lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[360px]">
                <MediaFrame
                  src={SITE_CONFIG.comboBannerImage}
                  alt={featuredCombo.name}
                  placeholderFile={SITE_CONFIG.comboPlaceholderFile}
                  caption="Ảnh Combo Lẩu gia đình bày bàn"
                  ratioLabel="Tỷ lệ 4:3 • Gợi ý 1000×750px"
                  dark
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. QUY TRÌNH SẢN XUẤT */}
        <section
          id="quy-trinh"
          className="scroll-mt-24 border-y border-[#EFE4D6] bg-[#FAF4EB] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
                Quy trình sạch tại xưởng
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#1F1814] sm:text-4xl">
                4 bước làm nên viên bò giòn ngọt
              </h2>
              <p className="mt-3 text-sm text-[#66584F] sm:text-base">
                Chú trọng từ khâu chọn thịt sáng sớm đến đóng gói giữ lạnh để sản phẩm
                giữ trọn vị tươi ngon khi tới tay gia đình bạn.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl border border-[#EADFD1] bg-white p-6 shadow-2xs"
                >
                  <span className="font-display text-4xl font-bold text-[#B91C1C]/20">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#1F1814]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#66584F]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. KHÁCH SỈ / QUÁN ĂN */}
        <section
          id="gia-si"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="grid items-center gap-8 rounded-3xl border border-[#E6CEB3] bg-gradient-to-r from-[#FFF6EC] to-[#FFFDF9] p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B91C1C]/10 px-3 py-1 text-xs font-bold text-[#B91C1C]">
                <Store className="h-3.5 w-3.5" />
                Hợp tác quán ăn & đại lý
              </span>
              <h2 className="mt-3 font-display text-2xl font-bold text-[#1F1814] sm:text-3xl">
                {SITE_CONFIG.wholesale.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D44] sm:text-base">
                {SITE_CONFIG.wholesale.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {SITE_CONFIG.wholesale.highlights.map((text) => (
                  <span
                    key={text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E7D5C1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3C2F27]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                    {text}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href={`https://zalo.me/${SITE_CONFIG.zaloPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0068FF] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0054CC] lg:w-auto"
              >
                <MessageCircle className="h-4 w-4" />
                Nhận báo giá sỉ qua Zalo
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#DFC9B1] bg-white px-6 py-3 text-sm font-semibold text-[#1F1814] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] lg:w-auto"
              >
                Hotline: {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* 7. ĐÁNH GIÁ KHÁCH HÀNG */}
        <section
          id="danh-gia"
          className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
              Phản hồi thực tế
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1F1814] sm:text-4xl">
              Khách hàng nói gì về bò viên nhà làm
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SAMPLE_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col rounded-2xl border border-[#EFE4D6] bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center gap-1 text-[#F59E0B]">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#4F4037]">
                  “{review.comment}”
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-[#F3EAE0] pt-4">
                  <div>
                    <p className="text-sm font-bold text-[#1F1814]">{review.name}</p>
                    <p className="text-xs text-[#7A6355]">{review.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#FAF4EB] px-2.5 py-1 text-[11px] font-medium text-[#8F1414]">
                    {review.tag}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* 8. FAQ */}
        <section
          id="hoi-dap"
          className="mx-auto max-w-4xl scroll-mt-24 px-4 pt-10 pb-20 sm:px-6 lg:px-8"
        >
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B91C1C]">
              Giải đáp nhanh
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#1F1814] sm:text-4xl">
              Câu hỏi thường gặp
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#EADFD1] bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-bold text-[#1F1814] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B91C1C] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F4ECE2] px-5 py-4 text-sm leading-relaxed text-[#5C4D44]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />

      <FloatingContact />

      <ProductModal
        product={modalState.product}
        initialVariant={modalState.variant}
        onClose={() => setModalState({ product: null, variant: null })}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onNotify={showToast}
      />

      {/* Toast thông báo */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#1F1814] px-5 py-3 text-xs font-semibold text-white shadow-xl sm:text-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FDE68A]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
