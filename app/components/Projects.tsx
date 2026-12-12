'use client';

import { useState } from 'react';
import { CATEGORIES, PROJECTS } from '@/app/lib/data';
import type { Category } from '@/app/lib/types';
import { Reveal } from './Reveal';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [filter, setFilter] = useState<Category | 'Semua'>('Semua');
  const list = filter === 'Semua' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative border-y border-on-surface/10 bg-surface/50 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">02 — Showcase</p>
            <h2 className="section-title mt-2">
              Poster, banner, feed, dan <span className="text-primary">infografis</span>.
            </h2>
            <p className="mt-4 text-[16px] leading-[26px] text-on-surface/70">
              Kumpulan karya visual yang pernah aku kerjakan untuk acara kampus,
              organisasi, dan project personal.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`filter ${filter === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((project, i) => (
            <ProjectCard
              key={`${filter}-${project.title}`}
              project={project}
              index={i}
            />
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-10 rounded-xl border border-dashed border-on-surface/20 p-8 text-center text-on-surface/50">
            Belum ada karya di kategori ini. Coba filter lain ya.
          </p>
        )}
      </div>
    </section>
  );
}