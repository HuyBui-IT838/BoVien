import { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  placeholderFile: string;
  ratioLabel?: string;
  caption?: string;
  dark?: boolean;
  className?: string;
  compact?: boolean;
}

/**
 * Hiển thị ảnh thật nếu có `src` hợp lệ; nếu để trống sẽ hiện khung ảnh mẫu gọn đẹp
 * (không gây lỗi 404 trên console) kèm gợi ý tên file để người dùng tự thay sau.
 */
export function MediaFrame({
  src,
  alt,
  placeholderFile,
  ratioLabel,
  caption,
  dark = false,
  className = '',
  compact = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src && src.trim() && !hasError);

  if (showImage) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Khung ảnh mẫu cho ${alt}`}
      className={`flex h-full w-full flex-col items-center justify-center p-4 text-center ${
        dark
          ? 'placeholder-pattern-dark text-[#F5E6D3]'
          : 'placeholder-pattern text-[#6F5749]'
      } ${className}`}
    >
      <div
        className={`flex items-center justify-center rounded-full border ${
          compact ? 'mb-1.5 h-9 w-9' : 'mb-3 h-12 w-12'
        } ${
          dark
            ? 'border-[#F5C67A]/35 bg-[#3D2821] text-[#F5C67A]'
            : 'border-[#B91C1C]/20 bg-white/85 text-[#B91C1C] shadow-xs'
        }`}
      >
        <ImagePlus className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
      </div>

      {!compact && (
        <>
          <p
            className={`text-sm font-semibold ${
              dark ? 'text-[#FFF7ED]' : 'text-[#2D211B]'
            }`}
          >
            {caption || `Ảnh: ${alt}`}
          </p>
          {ratioLabel && (
            <p
              className={`mt-1 text-xs ${
                dark ? 'text-[#E7D5C2]/80' : 'text-[#7A6355]'
              }`}
            >
              {ratioLabel}
            </p>
          )}
          <span
            className={`mt-2.5 inline-block max-w-full truncate rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              dark
                ? 'border-[#F5C67A]/25 bg-black/25 text-[#FDE68A]'
                : 'border-[#D9C7B5] bg-white/90 text-[#8F1414]'
            }`}
          >
            {placeholderFile}
          </span>
        </>
      )}
    </div>
  );
}
