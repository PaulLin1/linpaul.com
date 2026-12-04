'use client';

import Image from 'next/image';
import { useState } from 'react';
import Lightbox from '@/app/components/lightbox';

// A single inline image with the same caption row and expand button as the
// carousel. Spans only, since markdown can place this inside a <p>.
export default function ExpandableImage({
  src,
  alt,
  sizes,
}: {
  src: string;
  alt: string;
  sizes: string;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <span className="flex flex-col gap-2">
      <Image src={src} alt={alt} width={0} height={0} sizes={sizes} className="h-auto w-full" />

      <span className="flex items-center justify-between gap-3 pr-0.5 text-sm">
        <span className="font-['Helvetica',Arial,sans-serif] text-sm text-black">{alt}</span>
        <button
          onClick={() => setIsExpanded(true)}
          type="button"
          aria-label="Expand"
          className="flex h-9 w-9 shrink-0 items-center justify-center border-0 bg-white text-lg text-black shadow-none transition-colors duration-200 hover:bg-black hover:text-white focus:outline-none focus-visible:outline-none"
        >
          &#x26F6;
        </button>
      </span>

      {isExpanded && (
        <Lightbox src={src} caption={alt || undefined} onClose={() => setIsExpanded(false)} />
      )}
    </span>
  );
}
