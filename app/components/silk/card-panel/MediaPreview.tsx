/* eslint-disable @next/next/no-img-element */

type Props = {
  src: string;
  alt: string;
  maxHeight?: number;
  maxWidth?: number;
};

export function MediaPreview({ src, alt }: Props) {
  return (
    <div className="w-full h-full min-h-0 px-1 py-4 flex items-center justify-center">
      <div className="relative h-full max-w-full aspect-auto rounded-md overflow-hidden">
        <img
          alt={alt}
          src={src}
          className="block h-full w-auto max-w-full object-contain"
        />
        <BorderRing />
      </div>
    </div>
  );
}
/** Hairline inner border Silk draws over media. */
export function BorderRing() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 rounded-[inherit] border border-transparent [-webkit-mask:linear-gradient(#fff_0_0)_padding-box,linear-gradient(#fff_0_0)] [-webkit-mask-composite:destination-out] [mask-composite:exclude] mix-blend-multiply dark:mix-blend-plus-lighter z-[2] pointer-events-none chrome-bdr-tertiary"
    />
  );
}
