"use client";

import { useLayoutEffect, useRef, useState } from "react";

export type Tab<K extends string> = { key: K; label: string };

type Props<K extends string> = {
  tabs: Tab<K>[];
  active: K;
  onChange: (key: K) => void;
};

/** Segmented tabs with a sliding pill indicator. */
export function PanelTabs<K extends string>({ tabs, active, onChange }: Props<K>) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState({ x: 0, w: 0, h: 32 });

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[active];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    // Re-measure once web fonts load / tab sizes change, or the pill lands off-target.
    let cancelled = false;
    document.fonts?.ready.then(() => !cancelled && measure());
    const ro = new ResizeObserver(measure);
    Object.values(refs.current).forEach((el) => el && ro.observe(el));
    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [active, tabs]);

  const ease = { transitionTimingFunction: "cubic-bezier(0.33, 1, 0.68, 1)" };

  return (
    <div className="px-1.5 pb-2">
      <div className="relative flex w-full items-center justify-center">
        <div
          role="tablist"
          aria-orientation="horizontal"
          className="relative inline-flex min-w-0 items-center max-w-full gap-2"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-[rgba(0,0,0,0.043)] dark:bg-[rgba(255,255,255,0.12)] transition-[transform,width,height] duration-[180ms] motion-reduce:transition-none"
            style={{
              width: pill.w,
              height: pill.h,
              transform: `translateX(${pill.x}px)`,
              ...ease,
            }}
          />
          {tabs.map((t) => (
            <button
              key={t.key}
              ref={(el) => {
                refs.current[t.key] = el;
              }}
              type="button"
              role="tab"
              aria-selected={t.key === active}
              data-state={t.key === active ? "active" : "inactive"}
              onClick={() => onChange(t.key)}
              className="relative z-10 min-h-8 shrink-0 whitespace-nowrap rounded-full font-medium outline-none text-muted-foreground data-[state=active]:text-foreground focus-visible:ring transition-colors duration-[180ms] motion-reduce:transition-none inline-flex items-center justify-center px-2 text-[13px] leading-[16px]"
              style={ease}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
