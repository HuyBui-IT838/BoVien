import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { CartItem } from '../types';
import { buildZaloOrderMessage, formatVnd, type OrderCustomerInfo } from '../utils/format';
import { MediaFrame } from './MediaFrame';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onNotify: (message: string) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNotify,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<OrderCustomerInfo>({
    name: '',
    phone: '',
    address: '',
    deliverySlot: SITE_CONFIG.deliverySlots[0],
    note: '',
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFreeShip = Math.max(0, SITE_CONFIG.freeShippingThreshold - subtotal);
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / SITE_CONFIG.freeShippingThreshold) * 100)
  );

  const orderMessage = buildZaloOrderMessage(
    SITE_CONFIG.brandName,
    items,
    customer,
    subtotal,
    SITE_CONFIG.freeShippingThreshold
  );

  async function copyOrderText(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
      return true;
    } catch {
      return false;
    }
  }

  async function handleSendZalo() {
    const ok = await copyOrderText();
    if (ok) {
      onNotify('Đã sao chép nội dung đơn hàng! Dán vào khung chat Zalo để chốt đơn nhanh.');
    } else {
      onNotify('Đang mở Zalo — bạn có thể sao chép đơn hàng thủ công.');
    }
    window.open(`https://zalo.me/${SITE_CONFIG.zaloPhone}`, '_blank', 'noopener,noreferrer');
  }

  async function handleCopyOnly() {
    const ok = await copyOrderText();
    onNotify(
      ok
        ? 'Đã sao chép chi tiết đơn hàng vào bộ nhớ tạm.'
        : 'Trình duyệt chưa cho phép sao chép tự động.'
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng và đặt qua Zalo"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EADFD1] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B91C1C]" />
            <h2 className="text-lg font-bold text-[#1F1814]">
              Giỏ hàng ({items.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#4F4037] transition-colors hover:bg-[#F3E9DB] hover:text-[#1F1814] cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Empty state */}
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F1E7] text-[#B91C1C]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <p className="text-base font-bold text-[#1F1814]">Giỏ hàng đang trống</p>
            <p className="mt-1.5 max-w-xs text-sm text-[#66584F]">
              Hãy chọn loại bò viên bạn thích để gửi đơn nhanh qua Zalo hoặc gọi điện chốt đơn.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-[#B91C1C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8F1414] cursor-pointer"
            >
              Xem sản phẩm ngay
            </button>
          </div>
        ) : (
          <>
            {/* Scrollable body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {/* Thanh tiến độ freeship */}
              <div className="mb-4 rounded-2xl border border-[#EFE4D6] bg-[#FAF4EB] p-3.5">
                <p className="text-xs font-medium text-[#4F4037]">
                  {remainingForFreeShip > 0 ? (
                    <>
                      Mua thêm{' '}
                      <span className="font-bold text-[#B91C1C]">
                        {formatVnd(remainingForFreeShip)}
                      </span>{' '}
                      để được miễn phí giao hàng nội thành
                    </>
                  ) : (
                    <span className="font-semibold text-[#15803D]">
                      Bạn đã đủ điều kiện miễn phí giao hàng nội thành!
                    </span>
                  )}
                </p>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E9DAC8]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      remainingForFreeShip === 0 ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Danh sách món */}
              <ul className="space-y-3">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex gap-3 rounded-2xl border border-[#EFE4D6] bg-white p-3"
                  >
                    <div className="h-18 w-20 shrink-0 overflow-hidden rounded-xl border border-[#EFE4D6]">
                      <MediaFrame
                        src={item.image}
                        alt={item.productName}
                        placeholderFile={item.placeholderFile}
                        compact
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#1F1814]">
                            {item.productName}
                          </p>
                          <p className="text-xs text-[#7A6355]">{item.variantLabel}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#9A887B] transition-colors hover:text-[#B91C1C] cursor-pointer"
                          aria-label={`Xóa ${item.productName}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-[#E5D7C6] bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            className="p-1.5 text-[#4F4037] hover:text-[#B91C1C] cursor-pointer"
                            aria-label="Giảm số lượng"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-bold text-[#1F1814]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            className="p-1.5 text-[#4F4037] hover:text-[#B91C1C] cursor-pointer"
                            aria-label="Tăng số lượng"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#B91C1C]">
                          {formatVnd(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-2 text-right">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="text-xs font-medium text-[#8A7567] underline-offset-2 hover:text-[#B91C1C] hover:underline cursor-pointer"
                >
                  Xóa toàn bộ giỏ hàng
                </button>
              </div>

              {/* Form thông tin giao hàng */}
              <div className="mt-5 space-y-3 border-t border-[#EADFD1] pt-5">
                <p className="text-sm font-bold text-[#1F1814]">
                  Thông tin nhận hàng (gửi kèm Zalo)
                </p>

                <input
                  type="text"
                  placeholder="Họ và tên của bạn"
                  value={customer.name}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2D3C1] bg-white px-3.5 py-2.5 text-sm text-[#1F1814] placeholder:text-[#A39284] focus:border-[#B91C1C] focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Số điện thoại liên hệ"
                  value={customer.phone}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2D3C1] bg-white px-3.5 py-2.5 text-sm text-[#1F1814] placeholder:text-[#A39284] focus:border-[#B91C1C] focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Địa chỉ giao hàng"
                  value={customer.address}
                  onChange={(e) =>
                    setCustomer((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E2D3C1] bg-white px-3.5 py-2.5 text-sm text-[#1F1814] placeholder:text-[#A39284] focus:border-[#B91C1C] focus:outline-none"
                />
                <select
                  value={customer.deliverySlot}
                  onChange={(e) =>
                    setCustomer((prev) => ({ ...prev, deliverySlot: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#E2D3C1] bg-white px-3.5 py-2.5 text-sm text-[#1F1814] focus:border-[#B91C1C] focus:outline-none"
                  aria-label="Chọn khung giờ giao"
                >
                  {SITE_CONFIG.deliverySlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                <textarea
                  rows={2}
                  placeholder="Ghi chú (VD: ít tiêu, giao gọi trước 15 phút...)"
                  value={customer.note}
                  onChange={(e) => setCustomer((prev) => ({ ...prev, note: e.target.value }))}
                  className="w-full rounded-xl border border-[#E2D3C1] bg-white px-3.5 py-2.5 text-sm text-[#1F1814] placeholder:text-[#A39284] focus:border-[#B91C1C] focus:outline-none"
                />
              </div>
            </div>

            {/* Footer actions */}
            <div className="border-t border-[#EADFD1] bg-white px-5 py-4 shadow-[0_-8px_24px_rgba(31,24,20,0.06)]">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm text-[#66584F]">Tạm tính</span>
                <span className="text-xl font-extrabold text-[#B91C1C]">
                  {formatVnd(subtotal)}
                </span>
              </div>
              <p className="mb-3.5 text-[11px] text-[#8A7567]">
                {SITE_CONFIG.standardShippingNote}. Thanh toán COD hoặc chuyển khoản khi xác nhận.
              </p>

              <button
                type="button"
                onClick={handleSendZalo}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0068FF] px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0054CC] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                Sao chép & Gửi đơn qua Zalo
              </button>

              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyOnly}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E2D3C1] bg-[#FFFDF9] px-3 py-2 text-xs font-semibold text-[#3C2F27] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#15803D]" />
                      Đã sao chép
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Chép nội dung đơn
                    </>
                  )}
                </button>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B91C1C]/30 bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#B91C1C] transition-colors hover:bg-[#B91C1C] hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Gọi đặt ngay
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
