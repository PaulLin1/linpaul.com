'use client';

import { useState } from 'react';
import { ConnectionCard } from './ConnectionCard';
import { MediaActions } from './MediaActions';
import { MediaCaption } from './MediaCaption';
import { MediaPreview } from './MediaPreview';
import { PanelHeader } from './PanelHeader';
import { PanelTabs } from './PanelTabs';
import { RelatedGrid } from './RelatedGrid';
import type { PanelData } from './types';

type TabKey = 'related' | 'connections' | 'threads';

type Props = {
  data: PanelData;
  width?: number;
  onClose?: () => void;
};

export function CardPanel({ data, onClose }: Props) {
  const [tab, setTab] = useState<TabKey>('connections');

  return (
<aside
  className="
    relative flex flex-shrink-0 overflow-hidden z-[75] rounded-2xl
    bg-[linear-gradient(135deg,rgba(240,241,244,0.2),rgba(226,228,233,0.15))]
    backdrop-blur-[40px] backdrop-saturate-[1.6]
    border border-white/80
    shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_0_rgba(255,255,255,0.4),inset_1px_0_0_rgba(255,255,255,0.5),0_0_0_1px_rgba(0,0,0,0.05),0_12px_40px_rgba(0,0,0,0.10)]
  "
  style={{ width: 712 }}
>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(160deg,rgba(255,255,255,0.6)_0%,rgba(255,255,255,0.15)_35%,transparent_65%)]"
      />
      <div className="relative z-10 w-8 flex-shrink-0 -mx-3 cursor-col-resize" />

      <div className="flex-1 h-full flex flex-col overflow-hidden min-w-0 relative">
        <PanelHeader onClose={onClose} />

        <div className="flex-1 relative overflow-hidden z-10">
          <div
            className="no-scrollbar w-full overflow-y-auto h-full"
            style={{
              maskImage:
                'linear-gradient(black 0%, black calc(100% - 30px), transparent calc(100% - 10px))',
            }}
          >
            <div className="pb-4 flex flex-col h-screen">
              <div className="h-[63%] shrink-0">
                <MediaPreview src={data.media.src} alt={data.media.alt} />
              </div>

              {/* controls */}
              <div className="flex-1 min-h-0">
                <div className="flex flex-col gap-7 min-w-0 p-2 pb-32 lg:pb-4">
                  <div className="flex flex-col gap-2">
                    <MediaCaption {...data.caption} />
                    <MediaActions onDiscussions={() => setTab('threads')} />
                  </div>

                  <div className="gap-2">
                    <PanelTabs
                      active={tab}
                      onChange={setTab}
                      tabs={[
                        {
                          key: 'related',
                          label: `Related`,
                        },
                        {
                          key: 'connections',
                          label: `Connections`,
                        },
                        { key: 'threads', label: 'Threads' },
                      ]}
                    />

                    <div className="flex flex-col gap-3 pb-24 lg:pb-0">
                      {(() => {
                        switch (tab) {
                          case 'related':
                            return <RelatedGrid items={data.related} />;
                          case 'connections':
                            return (
                              <div className="flex flex-col gap-3">
                                {data.connections.map((c) => (
                                  <ConnectionCard key={c.href} connection={c} />
                                ))}
                              </div>
                            );
                          default:
                            return (
                              <p className="py-10 text-center text-sm text-muted-foreground">
                                No discussions yet
                              </p>
                            );
                        }
                      })()}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
