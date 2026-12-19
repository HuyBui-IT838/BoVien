import type { CartItem } from '../types';

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  address: string;
  deliverySlot: string;
  note: string;
}

export function buildZaloOrderMessage(
  brandName: string,
  items: CartItem[],
  customer: OrderCustomerInfo,
  subtotal: number,
  freeShippingThreshold: number
): string {
  const lines = [
    `ĐƠN ĐẶT HÀNG — ${brandName.toUpperCase()}`,
    '------------------------',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.productName} (${item.variantLabel}) x${item.quantity} = ${formatVnd(
          item.price * item.quantity
        )}`
    ),
    '------------------------',
    `Tạm tính: ${formatVnd(subtotal)}`,
    subtotal >= freeShippingThreshold
      ? 'Giao hàng: Đủ điều kiện miễn phí ship nội thành'
      : 'Giao hàng: Báo phí ship theo địa chỉ nhận',
    '',
    'THÔNG TIN NHẬN HÀNG',
    `• Họ tên: ${customer.name || '(chưa điền)'}`,
    `• SĐT: ${customer.phone || '(chưa điền)'}`,
    `• Địa chỉ: ${customer.address || '(chưa điền)'}`,
    `• Giờ giao: ${customer.deliverySlot}`,
  ];

  if (customer.note.trim()) {
    lines.push(`• Ghi chú: ${customer.note.trim()}`);
  }

  return lines.join('\n');
}
