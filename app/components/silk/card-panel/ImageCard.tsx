/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import type { ImageItem } from "./types";

type Props = {
  item: ImageItem;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
};

/** A single rounded image tile (used in connection strips and the Related grid). */
export function ImageCard({ item, className = "", style, onClick }: Props) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[13px] text-xs ${className}`}
      style={style}
    >
      <button type="button" onClick={onClick} className="block h-full w-full text-left">
        <div className="relative w-full h-full rounded-lg overflow-hidden">
          <img
            alt={item.alt}
            src={item.src}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center rounded-lg"
          />
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none rounded-lg chrome-bg-tertiary mix-blend-multiply opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100"
          />
        </div>
      </button>
    </div>
  );
}
