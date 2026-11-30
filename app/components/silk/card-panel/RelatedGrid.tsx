import { ImageCard } from "./ImageCard";
import type { ImageItem } from "./types";

/** "Related" masonry grid (CSS columns instead of Silk's virtualized absolute layout). */
export function RelatedGrid({ items }: { items: ImageItem[] }) {
  return (
    <section className="w-full">
      <div className="columns-3 gap-2 px-1">
        {items.map((item, i) => (
          <ImageCard
            key={`${item.src}-${i}`}
            item={item}
            className="mb-2 w-full break-inside-avoid"
            style={{ aspectRatio: item.aspect }}
          />
        ))}
      </div>
    </section>
  );
}
