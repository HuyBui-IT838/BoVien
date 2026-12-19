import { useEffect, useState } from 'react';
import { Flame, ShieldCheck, ShoppingBag, Snowflake, X } from 'lucide-react';
import type { Product, ProductVariant } from '../types';
import { formatVnd } from '../utils/format';
import { MediaFrame } from './MediaFrame';

interface ProductModalProps {
  product: Product | null;
  initialVariant: ProductVariant | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

export function ProductModal({
  product,
  initialVariant,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(initialVariant?.id ?? product.variants[0].id);
    }
  }, [product, initialVariant]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết ${product.name}`}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#FFFDF9] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#1F1814] shadow-md transition-colors hover:bg-[#FEF2F2] hover:text-[#B91C1C] cursor-pointer"
          aria-label="Đóng cửa sổ chi tiết"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid gap-0 md:grid-cols-2">
          <div className="aspect-[4/3] w-full md:aspect-auto md:min-h-full">
            <MediaFrame
              src={product.image}
              alt={product.name}
              placeholderFile={product.placeholderFile}
              ratioLabel={product.placeholderRatio}
            />
          </div>

          <div className="flex flex-col p-6 sm:p-7">
            {product.badge && (
              <span className="mb-2 inline-block w-fit rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-semibold text-[#B91C1C]">
                {product.badge}
              </span>
            )}
            <h2 className="font-display text-2xl font-bold text-[#1F1814]">
              {product.name}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D44]">
              {product.fullDesc}
            </p>

            {/* Quy cách */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#8A7567]">
                Chọn quy cách đóng gói
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]'
                          : 'border-[#E5D7C6] bg-white text-[#4F4037] hover:border-[#C5AD95]'
                      }`}
                    >
                      {variant.label} — {formatVnd(variant.price)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Thông tin thành phần / bảo quản / chế biến */}
            <div className="mt-5 space-y-3 rounded-2xl border border-[#EFE4D6] bg-[#FAF4EB] p-4 text-xs leading-relaxed text-[#4F4037]">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <div>
                  <span className="font-bold text-[#1F1814]">Thành phần: </span>
                  {product.ingredients}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Snowflake className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <div>
                  <span className="font-bold text-[#1F1814]">Bảo quản: </span>
                  {product.storage}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <div>
                  <span className="font-bold text-[#1F1814]">Mẹo chế biến: </span>
                  {product.cookingTip}
                </div>
              </div>
            </div>

            {/* Giá + CTA */}
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EFE4D6] pt-5">
              <div>
                <p className="text-xs text-[#7A6355]">Giá lựa chọn</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-[#B91C1C]">
                    {formatVnd(selectedVariant.price)}
                  </span>
                  {selectedVariant.compareAtPrice && (
                    <span className="text-sm text-[#9A887B] line-through">
                      {formatVnd(selectedVariant.compareAtPrice)}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedVariant);
                  onClose();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#B91C1C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#8F1414] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
