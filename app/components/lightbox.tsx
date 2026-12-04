'use client';

import Image from 'next/image';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface LightboxProps {
  src: string;
  caption?: string;
  onClose: () => void;
  // Carousel navigation; omitted for single images.
  nav?: { index: number; count: number; step: (delta: number) => void };
}

const BUTTON =
  'flex h-9 w-9 items-center justify-center border border-black bg-white text-lg text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black';

// Full-screen view of one image. Rendered into <body> so it can be opened from
// anywhere (including inside a <p>) and isn't trapped by a parent's layout.
export default function Lightbox({ src, caption, onClose, nav }: LightboxProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      else if (nav && nav.count > 1 && e.key === 'ArrowLeft') nav.step(-1);
      else if (nav && nav.count > 1 && e.key === 'ArrowRight') nav.step(1);
    }
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, nav]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={caption || 'Expanded image'}
      className="fixed inset-0 z-50 flex cursor-zoom-out flex-col gap-2 bg-black/60 p-8"
      onClick={onClose}
    >
      <div className="relative min-h-0 w-full flex-1">
        <Image src={src} alt={caption ?? ''} fill sizes="100vw" className="object-contain" />
      </div>

      <div
        className="flex cursor-default items-center justify-end gap-3 font-['Helvetica',Arial,sans-serif] text-sm text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {caption && <p className="m-0 mr-auto text-sm text-white">{caption}</p>}

        {nav && nav.count > 1 && (
          <>
            <button type="button" onClick={() => nav.step(-1)} aria-label="Previous image" className={BUTTON}>
              &#8592;
            </button>
            <span className="min-w-[3rem] text-center text-xs tracking-widest tabular-nums">
              {nav.index + 1} / {nav.count}
            </span>
            <button type="button" onClick={() => nav.step(1)} aria-label="Next image" className={BUTTON}>
              &#8594;
            </button>
          </>
        )}

        <button type="button" onClick={onClose} aria-label="Close" className={BUTTON}>
          &#x2715;
        </button>
      </div>
    </div>,
    document.body,
  );
}
