'use client';

import type { Project } from '@/app/lib/types';
import { ACCENT_BG, ACCENT_HEX } from '@/app/lib/sprites';
import { PixelSprite } from './PixelSprite';
import { Reveal } from './Reveal';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Reveal delay={index * 60}>
      <article className="group overflow-hidden rounded-xl border border-on-surface/10 bg-surface shadow-paper transition duration-300 hover:-translate-y-1.5 hover:border-primary/30">
        <div
          className={`relative grid aspect-[4/3] place-items-center overflow-hidden ${ACCENT_BG[project.accent]}`}
        >
          <div className="absolute inset-0 bg-dots opacity-60" />
          <PixelSprite
            rows={project.sprite}
            color={ACCENT_HEX[project.accent]}
            px={9}
            className="relative transition-transform duration-500 group-hover:scale-110"
          />
          <span className="absolute right-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-on-surface/70">
            {project.category}
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-[20px] leading-tight tracking-[-0.2px]">
              {project.title}
            </h3>
            <span className="shrink-0 text-[12px] font-semibold text-on-surface/35">
              {project.year}
            </span>
          </div>
          <p className="mt-2 text-[14px] leading-[22px] text-on-surface/65">
            {project.desc}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tools.map((tool) => (
              <span key={tool} className="badge">{tool}</span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  );
}