'use client';

import { useRef, useState } from 'react';

export interface RouteStop { title: string; desc: string; you: string[]; we: string[] }

export default function RouteMap({ stops, labels }: {
  stops: RouteStop[];
  labels: { you: string; we: string; list: string; prev: string; next: string };
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const last = stops.length - 1;
    const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (active === last ? 0 : active + 1)
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (active === 0 ? last : active - 1)
      : e.key === 'Home' ? 0 : e.key === 'End' ? last : -1;
    if (to < 0) return;
    e.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="sg-route" style={{ '--stops': stops.length, '--at': active } as React.CSSProperties}>
      <div className="sg-route__line" role="tablist" aria-label={labels.list} onKeyDown={onKey}>
        <span className="sg-route__track" aria-hidden="true"><i /></span>
        {stops.map((s, i) => (
          <button
            key={s.title}
            ref={el => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`stop-${i}`}
            aria-selected={i === active}
            aria-controls={`stop-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={i === active ? 'is-on' : i < active ? 'is-done' : ''}
          >
            <span className="sg-route__dot">{i + 1}</span>
            <span className="sg-route__name">{s.title}</span>
          </button>
        ))}
      </div>
      {stops.map((s, i) => (
        <div key={s.title} role="tabpanel" id={`stop-panel-${i}`} aria-labelledby={`stop-${i}`} hidden={i !== active} className="sg-route__panel">
          <div className="sg-route__main">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <div className="sg-route__nav">
              <button type="button" onClick={() => setActive(i - 1)} disabled={i === 0} aria-label={labels.prev}>←</button>
              <button type="button" onClick={() => setActive(i + 1)} disabled={i === stops.length - 1} aria-label={labels.next}>→</button>
            </div>
          </div>
          <div className="sg-route__col"><h4>{labels.you}</h4><ul>{s.you.map(x => <li key={x}>{x}</li>)}</ul></div>
          <div className="sg-route__col"><h4>{labels.we}</h4><ul>{s.we.map(x => <li key={x}>{x}</li>)}</ul></div>
        </div>
      ))}
    </div>
  );
}
