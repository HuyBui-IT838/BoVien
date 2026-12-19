import { useState } from 'react';
import { Eye, ShoppingBag } from 'lucide-react';
import type { Product, ProductVariant } from '../types';
import { formatVnd } from '../utils/format';
import { MediaFrame } from './MediaFrame';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, variant: ProductVariant) => void;
  onViewDetail: (product: Product, selectedVariant: ProductVariant) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onViewDetail,
}: ProductCardProps) {
  const defaultVariant =
    product.variants[1] && product.variants.length >= 2
      ? product.variants[1]
      : product.variants[0];

  const [selectedVariantId, setSelectedVariantId] = useState(defaultVariant.id);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];

  const discountPercent =
    selectedVariant.compareAtPrice && selectedVariant.compareAtPrice > selectedVariant.price
      ? Math.round(
          ((selectedVariant.compareAtPrice - selectedVariant.price) /
            selectedVariant.compareAtPrice) *
            100
        )
      : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#EADFD1] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D9C0A6] hover:shadow-lg">
      {/* Khung ảnh sản phẩm */}
      <button
        type="button"
        onClick={() => onViewDetail(product, selectedVariant)}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#EFE6DA] text-left cursor-pointer"
        aria-label={`Xem chi tiết ${product.name}`}
      >
        <MediaFrame
          src={product.image}
          alt={product.name}
          placeholderFile={product.placeholderFile}
          ratioLabel={product.placeholderRatio}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-[#B91C1C] px-3 py-1 text-xs font-semibold text-white shadow-sm">
            {product.badge}
          </span>
        )}

        {discountPercent && (
          <span className="absolute top-3 right-3 rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-bold text-[#92400E] shadow-xs">
            -{discountPercent}%
          </span>
        )}
      </button>

      {/* Nội dung */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-[#1F1814] transition-colors group-hover:text-[#B91C1C]">
          <button
            type="button"
            onClick={() => onViewDetail(product, selectedVariant)}
            className="text-left cursor-pointer"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#66584F]">
          {product.shortDesc}
        </p>

        {/* Chọn quy cách khối lượng */}
        <div className="mt-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#8A7567]">
            Chọn quy cách
          </p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariantId(variant.id)}
                  className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]'
                      : 'border-[#E5D7C6] bg-[#FFFDF9] text-[#4F4037] hover:border-[#C5AD95]'
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Giá & Nút hành động */}
        <div className="mt-auto pt-5">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-[#B91C1C]">
              {formatVnd(selectedVariant.price)}
            </span>
            {selectedVariant.compareAtPrice && (
              <span className="text-sm text-[#9A887B] line-through">
                {formatVnd(selectedVariant.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onAddToCart(product, selectedVariant)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#B91C1C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8F1414] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              Thêm vào giỏ
            </button>
            <button
              type="button"
              onClick={() => onViewDetail(product, selectedVariant)}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5D7C6] text-[#4F4037] transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C] cursor-pointer"
              aria-label={`Xem chi tiết ${product.name}`}
              title="Xem chi tiết"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
