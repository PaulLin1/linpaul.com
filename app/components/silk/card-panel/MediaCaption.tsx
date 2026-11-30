import type { Caption } from "./types";

export function MediaCaption({ before, chip, after }: Caption) {
  return (
    <div className="px-2 pt-1 empty:hidden">
      <p className="select-text text-[14px] leading-[28.25px] text-foreground [overflow-wrap:anywhere] text-center">
        {before} <Chip href={chip.href}>{chip.label}</Chip>
        {after}
      </p>
    </div>
  );
}

function Chip({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex max-w-full items-baseline align-baseline no-underline rounded-full px-[7.5px] py-[1.5px] cursor-pointer transition-opacity hover:opacity-70 text-[13px] leading-[16.25px] [--chip-brand:#4992d7] text-[color:var(--chip-brand)] border border-[color:color-mix(in_srgb,var(--chip-brand)_40%,transparent)] bg-transparent"
    >
      <span className="min-w-0 whitespace-normal [overflow-wrap:anywhere]">{children}</span>
    </a>
  );
}
