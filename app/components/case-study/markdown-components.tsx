import Image from 'next/image';
import ImageCarousel from '@/app/components/image-carousel';
import type { Components } from 'react-markdown';
import type { Element, ElementContent, Root } from 'hast';
// --- Obsidian callouts -------------------------------------------------------
// `> [!aside] Optional title` → <blockquote data-callout="aside" data-callout-title="…">
const CALLOUT = /^\[!(\w+)\][+-]?[ \t]*([^\n]*)\n?/;

function walk(node: Root | Element, fn: (el: Element) => void) {
  for (const child of node.children) {
    if (child.type === 'element') {
      fn(child);
      walk(child, fn);
    }
  }
}

export function rehypeCallouts() {
  return (tree: Root) => {
    walk(tree, (el) => {
      if (el.tagName !== 'blockquote') return;
      const p = el.children.find((c): c is Element => c.type === 'element');
      const text = p?.tagName === 'p' ? p.children[0] : undefined;
      if (!text || text.type !== 'text') return;

      const match = text.value.match(CALLOUT);
      if (!match) return;

      const [, type, title] = match;
      text.value = text.value.slice(match[0].length);
      el.properties.dataCallout = type.toLowerCase();
      el.properties.dataCalloutTitle = title || type[0].toUpperCase() + type.slice(1);
    });
  };
}

// --- Problem / Solution pairing ---------------------------------------------
// The first numbered list under a "Problem" heading and the first under a
// "Solution" heading are paired by number: item N links to its counterpart.
const PROBLEM = /^(problems?|issues?)$/i;
const SOLUTION = /^(solutions?|fixes)$/i;

function textOf(node: ElementContent | Element): string {
  if (node.type === 'text') return node.value;
  if (node.type === 'element') return node.children.map(textOf).join('');
  return '';
}

// Wrap an item's leading **bold** text in a link to its counterpart.
function linkLeadIn(li: Element, href: string, title: string) {
  const first = li.children.find(
    (c) => c.type === 'element' || (c.type === 'text' && c.value.trim()),
  );
  const parent = first?.type === 'element' && first.tagName === 'p' ? first : li;
  const i = parent.children.findIndex(
    (c) => c.type === 'element' || (c.type === 'text' && c.value.trim()),
  );
  const strong = parent.children[i];
  if (strong?.type !== 'element' || strong.tagName !== 'strong') return;
  parent.children[i] = {
    type: 'element',
    tagName: 'a',
    properties: { href, title, dataPairLink: true },
    children: [strong],
  };
}

export function rehypeProblemSolution() {
  return (tree: Root) => {
    const lists: Partial<Record<'problem' | 'solution', Element[]>> = {};
    let section: 'problem' | 'solution' | null = null;

    for (const node of tree.children) {
      if (node.type !== 'element') continue;
      if (/^h[1-3]$/.test(node.tagName)) {
        const heading = textOf(node).trim();
        section = PROBLEM.test(heading) ? 'problem' : SOLUTION.test(heading) ? 'solution' : null;
      } else if (node.tagName === 'ol' && section && !lists[section]) {
        lists[section] = node.children.filter(
          (c): c is Element => c.type === 'element' && c.tagName === 'li',
        );
        node.properties.dataPair = section;
      }
    }

    for (const [side, other] of [
      ['problem', 'solution'],
      ['solution', 'problem'],
    ] as const) {
      lists[side]?.forEach((li, i) => {
        const n = i + 1;
        li.properties.id = `${side}-${n}`;
        li.properties.dataPair = side;
        li.properties.dataN = n;
        if (lists[other]?.[i]) linkLeadIn(li, `#${other}-${n}`, `See ${other} ${n}`);
      });
    }
  };
}

// Same color for problem N and solution N.
const PAIR_COLORS = ['#e4572e', '#2a9d8f', '#d08c00', '#7b5ea7', '#1d70b8', '#d6336c'];

// Images and carousels sit on the right; the text wraps around them.
// `full` images and carousels take the whole width instead.
const FLOAT = 'float-right clear-right mb-4 ml-8 mt-1 w-1/2';
const FULL = 'clear-both my-8 w-full';

// --- Element overrides -------------------------------------------------------
const isImage = (c: ElementContent) => c.type === 'element' && c.tagName === 'img';
const isBlank = (c: ElementContent) => c.type === 'text' && !c.value.trim();

export function markdownComponents(imageBase: string): Components {
  const resolve = (src: string) => (/^(\/|https?:)/.test(src) ? src : `${imageBase}/${src}`);

  return {
    // Drop the <p> around image-only paragraphs so each image floats on its own.
    p({ node, children, ...props }) {
      const kids = node?.children ?? [];
      if (kids.some(isImage) && kids.every((c) => isImage(c) || isBlank(c))) {
        return <>{children}</>;
      }
      return <p {...props}>{children}</p>;
    },

    img({ src, alt, title }) {
      if (typeof src !== 'string' || !src) return null;
      const url = resolve(src);
      return (
        <span className={`${title === 'full' ? FULL : FLOAT} not-prose block`}>
          <Image
            src={url}
            alt={alt ?? ''}
            width={0}
            height={0}
            sizes={
              title === 'full' ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 768px) 100vw, 30vw'
            }
            className="h-auto w-full"
          />
          {alt && <span className="mt-2 block text-sm text-neutral-500">{alt}</span>}
        </span>
      );
    },

    li({ node, children, ...props }) {
      const side = node?.properties?.dataPair;
      if (!side) return <li {...props}>{children}</li>;
      const color = PAIR_COLORS[(Number(node.properties.dataN) - 1) % PAIR_COLORS.length];
      return (
        <li
          id={String(node.properties.id)}
          style={{ '--pair': color } as React.CSSProperties}
          className="scroll-mt-6 rounded-sm transition-colors duration-700 marker:font-medium marker:text-[var(--pair)] target:bg-[color-mix(in_srgb,var(--pair)_10%,transparent)] [&_a[data-pair-link]]:no-underline [&_a[data-pair-link]_strong]:text-[var(--pair)] [&_a[data-pair-link]]:transition-opacity [&_a[data-pair-link]:hover]:opacity-70"
        >
          {children}
        </li>
      );
    },

    blockquote({ node, children, ...props }) {
      const type = node?.properties?.dataCallout;
      if (!type) return <blockquote {...props}>{children}</blockquote>;

      // > [!carousel] with images inside → an inline carousel.
      if (type === 'carousel') {
        const full = String(node.properties.dataCalloutTitle).trim().toLowerCase() === 'full';
        const images: { src: string; caption?: string }[] = [];
        walk(node, (el) => {
          if (el.tagName === 'img' && typeof el.properties.src === 'string') {
            const alt = el.properties.alt ? String(el.properties.alt) : undefined;
            images.push({ src: resolve(el.properties.src), caption: alt || undefined });
          }
        });
        return (
          <div className={`${full ? FULL : FLOAT} not-prose`}>
            <ImageCarousel images={images} />
          </div>
        );
      }
      return (
        <aside className="not-prose my-8 border-l-2 border-black bg-neutral-50 px-5 py-4 text-black [&_p]:my-2 [&_p:last-child]:mb-0">
          <div className="mb-1 text-xs uppercase tracking-widest text-neutral-500">
            {String(node.properties.dataCalloutTitle)}
          </div>
          {children}
        </aside>
      );
    },
  };
}
