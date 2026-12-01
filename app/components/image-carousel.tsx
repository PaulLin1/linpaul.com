'use client';

import Image from 'next/image';
import { useState } from 'react';

export interface CarouselImage {
  src: string;
  caption?: string;
}

export default function ImageCarousel({ images }: { images: CarouselImage[] }) {
  const [index, setIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  // height / width of each image, filled in as they load.
  const [ratios, setRatios] = useState<Record<string, number>>({});

  if (images.length === 0) return null;

  const image = images[index];
  const known = Object.values(ratios);
  const aspect = known.length ? Math.max(...known) : 3 / 4; // 4:3 until the images load
  const step = (delta: number) => setIndex((index + delta + images.length) % images.length);

  function expandImage() {
    setIsExpanded(true);
  }
  return (
    <div className="flex flex-col gap-2">
      {/* The box takes the shape of the tallest image, so landscape sets don't
          leave empty space and the box doesn't jump between slides. All images
          are rendered (only the current one visible) so their sizes are known. */}
      <div className="relative w-full" style={{ aspectRatio: `1 / ${aspect}` }}>
        {images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.caption ?? ''}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className={`object-contain ${i === index ? 'opacity-100' : 'opacity-0'}`}
            priority={i === 0}
            onLoad={(e) => {
              const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
              if (w && h) setRatios((r) => ({ ...r, [img.src]: h / w }));
            }}
          />
        ))}
      </div>

      {/* pr-0.5 keeps the last button's border and focus ring clear of the
          scroll container's edge, which clips anything flush against it. */}
      <div className="flex items-center justify-between gap-3 pr-0.5 text-sm">
        <p className="m-0 font-['Helvetica',Arial,sans-serif] text-sm text-black">
          {image.caption}
        </p>
        {images.length > 1 && (
          <div className="flex shrink-0 items-center gap-3 font-['Helvetica',Arial,sans-serif] text-black">
            <button
              onClick={expandImage}
              type="button"
              aria-label="Expand"
              className="flex h-9 w-9 items-center justify-center border-0 bg-white text-lg text-black shadow-none transition-colors duration-200 hover:bg-black hover:text-white focus:outline-none focus-visible:outline-none"
            >
              &#x26F6;
            </button>

            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="flex h-9 w-9 items-center justify-center border border-black bg-white text-lg text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              &#8592;
            </button>

            <span className="min-w-[3rem] text-center text-xs tracking-widest tabular-nums">
              {index + 1} / {images.length}
            </span>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="flex h-9 w-9 items-center justify-center border border-black bg-white text-lg text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              &#8594;
            </button>
          </div>
        )}
      </div>
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 flex flex-col gap-2 bg-black/60 p-8"
          onClick={() => setIsExpanded(false)}
        >
          <div className="relative min-h-0 w-full flex-1">
            <Image
              src={image.src}
              alt={image.caption ?? ''}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div
            className="flex items-center justify-between gap-3 text-sm"
            onClick={(e) => e.stopPropagation()}
          >
<div></div>
            <div className="flex shrink-0 items-center gap-3 font-['Helvetica',Arial,sans-serif] text-white">
                          <p className="m-0 font-['Helvetica',Arial,sans-serif] text-sm text-white">
              {image.caption}
            </p>
              <button
                onClick={() => setIsExpanded(false)}
                type="button"
                aria-label="Close"
                className="flex h-9 w-9 items-center justify-center border-0 bg-white text-lg text-black shadow-none transition-colors duration-200 hover:bg-black hover:text-white focus:outline-none focus-visible:outline-none"
              >
                &#x2715;
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="flex h-9 w-9 items-center justify-center border border-black bg-white text-lg text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    &#8592;
                  </button>

                  <span className="min-w-[3rem] text-center text-xs tracking-widest tabular-nums">
                    {index + 1} / {images.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="flex h-9 w-9 items-center justify-center border border-black bg-white text-lg text-black transition-colors duration-200 hover:bg-black hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    &#8594;
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}