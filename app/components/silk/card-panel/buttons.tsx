import type { ButtonHTMLAttributes, ReactNode } from "react";

/** Translucent overlay Silk shows on hover/press over buttons. */
function HoverOverlay() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none rounded-[inherit] z-[4] transition-opacity duration-200 ease-out mix-blend-overlay dark:mix-blend-plus-lighter chrome-bg-secondary opacity-0 group-hover:opacity-100"
    />
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

/** Ghost icon button used in the panel header. */
export function IconButton({ children, ...props }: ButtonProps) {
  return (
    <div className="group relative flex items-center rounded-full sm:rounded-[1rem] focus-visible:ring">
      <HoverOverlay />
      <button
        type="button"
        className="w-full inline-flex justify-center whitespace-nowrap text-sm font-medium ease-out disabled:pointer-events-none disabled:opacity-50 text-muted-foreground hover:text-accent-foreground transition-colors duration-200 h-10 rounded-md items-center gap-1 px-2 py-1.5"
        {...props}
      >
        {children}
      </button>
    </div>
  );
}

type PillProps = ButtonProps & {
  /** "secondary" = grey round icon pill, "brand" = filled CTA */
  variant?: "secondary" | "brand";
  wide?: boolean;
  /** Render as an external link instead of a button. */
  href?: string;
};

const inner =
  "w-full h-full inline-flex items-center justify-center whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200 ease-out disabled:pointer-events-none disabled:opacity-50 gap-2 z-0 rounded-full shadow-none";

/** Rounded pill button used for the media actions row. */
export function PillButton({
  variant = "secondary",
  wide = false,
  href,
  children,
  ...props
}: PillProps) {
  const bg = variant === "brand" ? "chrome-bg-brand" : "chrome-bg-pill-secondary";
  const size = wide
    ? "w-full min-w-0"
    : "w-14 min-w-[calc(56px/var(--media-info-zoom,1))]";
  const text =
    variant === "brand"
      ? "text-brand-label text-[15px] font-medium px-4"
      : "text-secondary-foreground text-sm font-medium p-0 shrink-0";

  return (
    <div
      className={`group relative isolate flex items-center focus-visible:ring rounded-full h-12 min-h-[calc(48px/var(--media-info-zoom,1))] ${size}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 rounded-[inherit] z-[-1] pointer-events-none transition-[background-color,opacity,box-shadow] duration-200 ease-out ${bg}`}
      />
      <HoverOverlay />
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={props["aria-label"]}
          className={`${inner} ${text}`}
        >
          {children}
        </a>
      ) : (
        <button type="button" className={`${inner} ${text}`} {...props}>
          {children}
        </button>
      )}
    </div>
  );
}
