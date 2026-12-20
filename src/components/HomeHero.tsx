'use client';

import { useState } from 'react';
import HkPhoto, { type HkPhotoName } from '@/components/HkPhoto';

export interface FinderItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  desc: string;
  points: string[];
  href: string;
  waHref: string;
  photo: HkPhotoName;
  place: string;
}

export default function HomeHero({ items, children, labels }: {
  items: FinderItem[];
  children: React.ReactNode;
  labels: { title: string; hint: string; details: string; whatsapp: string };
}) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<number[]>([0]);

  const load = (i: number) => setSeen(s => (s.includes(i) ? s : [...s, i]));
  const choose = (i: number) => { load(i); setActive(i); };

  return (
    <section className="sg-hero sg-hero--home">
      {items.map((item, i) => seen.includes(i) && (
        <div key={item.key} className={`sg-hero__slide${i === active ? ' is-on' : ''}`}>
          <HkPhoto name={item.photo} className="sg-hero__img" priority={i === 0} />
        </div>
      ))}
      <div className="sg-hero__shade" />
      <div className="sg-wrap sg-hero__body sg-hero__grid">
        <div>{children}</div>
        <div className="sg-finder">
          <h2>{labels.title}</h2>
          <p className="sg-finder__hint">{labels.hint}</p>
          {items.map((item, i) => {
            const on = i === active;
            return (
              <div key={item.key} className={`sg-finder__item${on ? ' is-on' : ''}`}>
                <h3>
                  <button
                    type="button"
                    id={`finder-${item.key}`}
                    aria-expanded={on}
                    aria-controls={`finder-panel-${item.key}`}
                    onClick={() => choose(i)}
                    onPointerEnter={() => load(i)}
                    onFocus={() => load(i)}
                  >
                    <span className="sg-finder__icon">{item.icon}</span>
                    <span className="sg-finder__label">{item.label}</span>
                    <span className="sg-finder__mark" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`finder-panel-${item.key}`} role="region" aria-labelledby={`finder-${item.key}`} className="sg-finder__panel">
                  <div className="sg-finder__inner">
                    <p>{item.desc}</p>
                    <ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul>
                    <div className="sg-finder__links">
                      <a href={item.href} className="sg-finder__go">{labels.details}<span aria-hidden="true"> →</span></a>
                      <a href={item.waHref} target="_blank" rel="noopener noreferrer">{labels.whatsapp}</a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className="sg-hero__place" aria-hidden="true">{items[active].place}</p>
    </section>
  );
}
