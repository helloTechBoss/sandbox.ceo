'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

export interface Tab {
  key: string;
  label: string;
}

interface Props {
  tabs: Tab[];
  activeTab: string;
}

export default function SubTabNav({ tabs, activeTab }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const setTab = useCallback((key: string) => {
    const params = new URLSearchParams();
    if (key !== tabs[0].key) params.set('tab', key);
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [pathname, router, tabs]);

  return (
    <>
      <div style={{
        position: 'sticky', top: 68, zIndex: 100,
        background: '#fff', borderBottom: '1px solid #E2E8F0',
        boxShadow: '0 2px 8px rgba(0,0,0,.04)',
        overflow: 'hidden',
      }}>
        <nav className="tab-scroll" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', overflowX: 'auto', gap: 0 }}>
          {tabs.map(tab => {
            const active = tab.key === activeTab;
            return (
              <button
                key={tab.key}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => setTab(tab.key)}
                style={{
                  padding: '14px 16px', background: 'none', border: 'none',
                  borderBottom: active ? '3px solid #EF4444' : '3px solid transparent',
                  fontFamily: "'Noto Sans TC',sans-serif", fontSize: '.95rem',
                  fontWeight: active ? 700 : 500, color: active ? '#0F2557' : '#52607A',
                  cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all .15s',
                  letterSpacing: '.01em', flexShrink: 0,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
      <style>{`
        .tab-scroll{-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .tab-scroll::-webkit-scrollbar{display:none}
        @media(max-width:768px){
          .tab-scroll{padding:0 12px!important}
        }
      `}</style>
    </>
  );
}
