import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function FloatingContact() {
  return (
    <div className="fixed right-4 bottom-5 z-30 flex flex-col gap-2.5 sm:right-6 sm:bottom-6">
      <a
        href={`https://zalo.me/${SITE_CONFIG.zaloPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#0068FF] text-white shadow-lg transition-transform hover:scale-105"
        aria-label="Chat Zalo tư vấn"
        title="Chat Zalo tư vấn"
      >
        <MessageCircle className="h-5 w-5" />
      </a>
      <a
        href={`tel:${SITE_CONFIG.phoneRaw}`}
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#B91C1C] text-white shadow-lg transition-transform hover:scale-105"
        aria-label="Gọi điện đặt hàng"
        title={`Gọi ngay ${SITE_CONFIG.phoneDisplay}`}
      >
        <Phone className="h-5 w-5" />
      </a>
    </div>
  );
}
