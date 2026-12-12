'use client';

import { useState } from 'react';
import { ENTRIES } from '@/app/lib/data';
import type { TabKey } from '@/app/lib/types';
import { Reveal } from './Reveal';
import { EntryCard } from './EntryCard';

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'work', label: 'Work Experience' },
  { key: 'academic', label: 'Academic' },
  { key: 'org', label: 'Organisasi' },
];

export function About() {
  const [activeTab, setActiveTab] = useState<TabKey>('work');

  return (
    <section id="about" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">01 — About</p>
          <h2 className="section-title mt-2">
            Pengalaman, belajar, dan <span className="text-primary">organisasi</span>.
          </h2>
          <p className="mt-4 text-[16px] leading-[26px] text-on-surface/70">
            Tiga hal yang paling membentuk cara aku bekerja: ngoding di magang,
            belajar di kampus, dan ngurus publikasi &amp; dokumentasi di organisasi.
          </p>
        </Reveal>

        <Reveal className="mt-9 flex flex-wrap gap-2">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`tab ${activeTab === tab.key ? 'is-active' : ''}`}
              role="tab"
              aria-selected={activeTab === tab.key}
            >
              {tab.label}
            </button>
          ))}
        </Reveal>

        <div className="mt-6 grid gap-5 md:grid-cols-2" role="tabpanel">
          {ENTRIES[activeTab].map((entry, i) => (
            <EntryCard key={`${activeTab}-${entry.title}`} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}