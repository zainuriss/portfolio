'use client';

import type { Entry } from '@/app/lib/types';
import { Reveal } from './Reveal';

interface EntryCardProps {
  entry: Entry;
  index: number;
}

export function EntryCard({ entry, index }: EntryCardProps) {
  return (
    <Reveal delay={index * 70}>
      <article className="group relative rounded-xl border border-on-surface/10 bg-surface p-6 shadow-paper transition duration-300 hover:-translate-y-1 hover:border-primary/30">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-[21px] leading-tight tracking-[-0.2px]">
              {entry.title}
            </h3>
            <p className="mt-1 text-[14px] font-semibold text-primary">{entry.org}</p>
          </div>
          <span className="chip shrink-0">{entry.period}</span>
        </div>
        <p className="mt-3 text-[15px] leading-[24px] text-on-surface/70">{entry.desc}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {entry.tools.map((tool) => (
            <span key={tool} className="badge">{tool}</span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}