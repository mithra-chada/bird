import type { CSSProperties } from "react";
import type { Img as ImgData } from "@/lib/data";

/**
 * Responsive photograph: full srcset from the original source (iNaturalist up to 2048px,
 * Wikimedia Commons up to the original width), so every slot gets the sharpest file it needs.
 */
export default function Img({ img, alt, sizes, className, style, eager = false }: {
  img: NonNullable<ImgData>; alt: string; sizes: string; className?: string; style?: CSSProperties; eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.medium} srcSet={img.srcset} sizes={sizes} alt={alt} className={className} style={style}
      width={img.w} height={img.h} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : undefined}
    />
  );
}
