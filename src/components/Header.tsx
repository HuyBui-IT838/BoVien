import { useState } from 'react';
import { Menu, Phone, ShoppingBag, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#san-pham', label: 'Sản phẩm' },
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#gia-si', label: 'Giá sỉ' },
  { href: '#danh-gia', label: 'Đánh giá' },
  { href: '#hoi-dap', label: 'Hỏi đáp' },
  { href: '#lien-he', label: 'Liên hệ' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EADFD1] bg-[#FFFDF9]/95 backdrop-blur-md">
      {/* Thanh thông báo trên cùng */}
      <div className="bg-[#8F1414] px-4 py-2 text-center text-xs font-medium text-[#FFF8F1] sm:text-[13px]">
        {SITE_CONFIG.announcement}
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B91C1C] text-white shadow-sm transition-transform group-hover:scale-105">
            <span className="font-display text-lg font-bold tracking-tight">BV</span>
          </div>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold text-[#1F1814] sm:text-xl">
              {SITE_CONFIG.brandName}
            </p>
            <p className="hidden text-[11px] font-medium tracking-wide text-[#7A6355] uppercase sm:block">
              {SITE_CONFIG.brandTagline}
            </p>
          </div>
        </a>

        {/* Menu desktop */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A3B33] transition-colors hover:text-[#B91C1C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            className="hidden items-center gap-2 rounded-full border border-[#E5D5C3] bg-white px-3.5 py-2 text-sm font-semibold text-[#1F1814] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-[#B91C1C]" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#B91C1C] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8F1414] cursor-pointer"
            aria-label="Mở giỏ hàng"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Giỏ hàng</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FDE68A] px-1 text-xs font-bold text-[#7C1212]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5D5C3] text-[#1F1814] lg:hidden cursor-pointer"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {mobileMenuOpen && (
        <div className="border-t border-[#EADFD1] bg-[#FFFDF9] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#2D211B] transition-colors hover:bg-[#F7F1E7] hover:text-[#B91C1C]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5D5C3] bg-white px-4 py-2.5 text-sm font-semibold text-[#B91C1C]"
            >
              <Phone className="h-4 w-4" />
              Gọi ngay: {SITE_CONFIG.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
