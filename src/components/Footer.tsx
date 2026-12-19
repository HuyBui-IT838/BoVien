import { Clock, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Footer() {
  return (
    <footer id="lien-he" className="border-t border-[#3A2821] bg-[#1F1512] text-[#EADED3]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Cột 1: Thương hiệu */}
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B91C1C] text-white">
              <span className="font-display text-lg font-bold">BV</span>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-white">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-xs uppercase tracking-wide text-[#D4B89B]">
                {SITE_CONFIG.brandTagline}
              </p>
            </div>
          </div>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CDBBAE]">
            Chuyên sản xuất và cung cấp bò viên tươi thủ công mỗi sáng — không hàn the,
            đóng gói hút chân không sạch sẽ, phục vụ gia đình và giá sỉ cho quán ăn.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`https://zalo.me/${SITE_CONFIG.zaloPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0054CC]"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo ngay
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#5B4136] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#FDE68A] hover:text-[#FDE68A]"
            >
              <Phone className="h-4 w-4" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Cột 2: Liên hệ */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FDE68A]">
            Thông tin cửa hàng
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-[#D8C8BC]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>{SITE_CONFIG.address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>{SITE_CONFIG.openingHours}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
              <span>{SITE_CONFIG.deliveryAreas}</span>
            </li>
          </ul>
        </div>

        {/* Cột 3: Liên kết nhanh */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#FDE68A]">
            Chuyên mục
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-[#D8C8BC]">
            <li>
              <a href="#san-pham" className="transition-colors hover:text-white">
                Bảng giá bò viên
              </a>
            </li>
            <li>
              <a href="#quy-trinh" className="transition-colors hover:text-white">
                Quy trình sản xuất
              </a>
            </li>
            <li>
              <a href="#gia-si" className="transition-colors hover:text-white">
                Chính sách khách sỉ
              </a>
            </li>
            <li>
              <a href="#hoi-dap" className="transition-colors hover:text-white">
                Hướng dẫn bảo quản & FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#32221C] px-4 py-5 text-center text-xs text-[#A99384]">
        © {new Date().getFullYear()} {SITE_CONFIG.brandName}. Thông tin hiển thị hiện là
        dữ liệu mẫu — dễ dàng chỉnh sửa trong{' '}
        <code className="rounded bg-[#2C1E19] px-1.5 py-0.5 text-[#FDE68A]">
          src/config/siteConfig.ts
        </code>
        .
      </div>
    </footer>
  );
}
