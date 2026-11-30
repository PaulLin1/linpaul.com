/* eslint-disable @next/next/no-img-element */
import { ImageCard } from "./ImageCard";
import { GalleryIcon } from "./icons";
import type { Connection } from "./types";

/** One collection ("connection") this media has been saved into. */
export function ConnectionCard({ connection }: { connection: Connection }) {
  const { title, href, thumbnail, author, date, cardCount, badge, quote, items } = connection;

  return (
    <div
      className="
        relative rounded-[30px] z-0
        bg-[linear-gradient(135deg,rgba(150,153,160,0.28),rgba(120,123,130,0.22))]
        backdrop-blur-[40px] backdrop-saturate-[1.6]
        border border-white/60
        shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(255,255,255,0.25),inset_1px_0_0_rgba(255,255,255,0.35),0_0_0_1px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.08)]
      "
    >
      {/* glass sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[-1] rounded-[inherit] bg-[linear-gradient(160deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0.08)_35%,transparent_65%)]"
      />

      <div className="px-3 lg:px-2.5 pt-3 lg:pt-2">
        <div className="relative rounded-[16px] p-2 flex gap-3 min-w-0 items-center">
          <a href={href} aria-label={`Open ${title}`} className="flex-shrink-0">
            <CollectionThumb thumbnail={thumbnail} avatar={author.avatar} />
          </a>

          <div className="flex flex-col min-w-0 flex-1 gap-0">
            <a href={href} className="text-base font-medium line-clamp-1 break-all hover:underline">
              {title}
            </a>
            <span className="text-sm text-muted-foreground line-clamp-1 -mt-0.5">
              by{" "}
              <a href={author.href} className="font-semibold hover:underline">
                {author.name}
              </a>{" "}
              · {date}
            </span>
          </div>

          <div className="flex items-center gap-[6px] flex-shrink-0 h-6 self-start">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <GalleryIcon className="size-3" />
              {cardCount}
            </span>
            {badge && (
              <span className="inline-flex h-[22px] shrink-0 items-center rounded-[11px] px-[7px] text-[11px] font-medium leading-none text-muted-foreground bg-[rgba(113,113,122,0.1)] dark:bg-[rgba(161,161,170,0.1)]">
                {badge}
              </span>
            )}
          </div>
        </div>

        {quote && (
          <p className="select-text text-base italic break-words mt-1 pl-14 pr-3.5 lg:pr-3 line-clamp-3">
            {quote}
          </p>
        )}
      </div>

      <ImageStrip items={items} />
    </div>
  );
}

/** Collection cover with the owner's avatar notched into the corner. */
function CollectionThumb({ thumbnail, avatar }: { thumbnail: string; avatar: string }) {
  return (
    <div className="relative size-9 shrink-0">
      <div
        className="size-9 overflow-hidden rounded-[9px]"
        style={{
          maskImage: "radial-gradient(circle at 28px 28px, transparent 12.5px, black 13px)",
        }}
      >
        <img alt="" src={thumbnail} loading="lazy" className="size-full object-cover" />
      </div>
      <div className="absolute -bottom-[5px] -right-[5px] flex size-[26px] items-center justify-center">
        <span className="relative flex shrink-0 overflow-hidden rounded-full size-5">
          <img alt="" src={avatar} className="absolute inset-0 h-full w-full object-cover" />
        </span>
      </div>
    </div>
  );
}

/** Horizontally scrolling row of the collection's other cards. */
function ImageStrip({ items }: { items: Connection["items"] }) {
  return (
    <div className="lg:py-2.5 py-3.5 @container">
      <div className="relative w-full overflow-clip">
        <div
          className="flex gap-2 overflow-x-scroll scrollbar-hide pl-[68px] lg:pl-[66px] pr-3.5 lg:pr-2.5"
          style={{ overscrollBehaviorX: "contain" }}
        >
          {items.map((item, i) => (
            <ImageCard
              key={`${item.src}-${i}`}
              item={item}
              className="flex-shrink-0"
              style={{
                height: "clamp(61.6px, 22cqw, 176px)",
                width: `clamp(${(61.6 * item.aspect).toFixed(1)}px, ${(22 * item.aspect).toFixed(2)}cqw, ${(176 * item.aspect).toFixed(0)}px)`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
