'use client';

import { Fragment, useEffect, useState } from 'react';
import { PixelSprite } from './PixelSprite';
import { Reveal } from './Reveal';
import { ACCENT_HEX, SPRITES } from '@/app/lib/sprites';
import { MARQUEE_ITEMS, ROLES } from '@/app/lib/data';
import { cssVars } from '@/app/lib/utils';
import type { Accent } from '@/app/lib/types';
import { useApp } from '@/app/providers/AppProviders';

const FLOATING_DECORATIONS: Array<{
  sprite: keyof typeof SPRITES;
  accent: Accent;
  px: number;
  left: number;
  top: number;
}> = [
  { sprite: 'star', accent: 'primary', px: 5, left: 8, top: 14 },
  { sprite: 'heart', accent: 'secondary', px: 4, left: 82, top: 12 },
  { sprite: 'bolt', accent: 'tertiary', px: 4, left: 72, top: 68 },
  { sprite: 'ghost', accent: 'primary', px: 3, left: 14, top: 78 },
  { sprite: 'smiley', accent: 'secondary', px: 3, left: 90, top: 46 },
];

export function Hero() {
  const { t } = useApp();
  const [roleIndex, setRoleIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFading(true);
      window.setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setFading(false);
      }, 260);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="hero" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        {FLOATING_DECORATIONS.map((d, i) => (
          <div
            key={`${d.sprite}-${i}`}
            className="floaty absolute opacity-70"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              animationDelay: `${i * 0.7}s`,
            }}
          >
            <PixelSprite rows={SPRITES[d.sprite]} color={ACCENT_HEX[d.accent]} px={d.px} />
          </div>
        ))}
      </div>

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="grid gap-14 md:grid-cols-[1.15fr_.85fr] md:items-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-secondary/40 bg-secondary-90 px-3 py-1.5 text-[12px] font-semibold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-tertiary" />
              Open for collaboration
            </span>

            <h1 className="mt-5 font-display text-[42px] leading-[1.06] tracking-[-1.5px] sm:text-[54px] md:text-[72px] md:leading-[82px]">
              {t('hero').greeting} <span className="text-primary">Faiz</span> —<br className="hidden sm:block" />
               {/* Ubah kalimat statis jadi conditional atau translate manual */}
              {useApp().lang === 'id' ? (
                <>bikin karya yang <span className="relative inline-block"><span className="relative z-10">hidup</span><span className="absolute inset-x-0 bottom-1 z-0 h-3 bg-secondary/60" /></span>.</>
              ) : (
                <>making things <span className="relative inline-block"><span className="relative z-10">come alive</span><span className="absolute inset-x-0 bottom-1 z-0 h-3 bg-secondary/60" /></span>.</>
              )}
              .
            </h1>

            <p className="mt-6 max-w-xl text-[17px] leading-[27px] text-on-surface/70">
              {useApp().lang === 'id' 
                ? 'Creative designer & PDD enthusiast yang juga ngoding. Aku menggabungkan desain grafis, dokumentasi acara, dan sentuhan pixel-art untuk bikin cerita visual yang ramah dan gampang dicerna.' 
                : 'A creative designer & PDD enthusiast who also codes. I blend graphic design, event documentation, and pixel-art touches to craft friendly and digestible visual stories.'}
            </p>

            <p className="mt-5 flex flex-wrap items-center gap-2 text-sm font-semibold">
              <span className="text-on-surface/45">{t('hero').role}</span>
              <span
                className={`caret font-display text-[19px] text-tertiary transition-opacity duration-300 ${
                  fading ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {ROLES[roleIndex]}
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">{t('hero').btnWork}</a>
              <a href="#contact" className="btn-secondary">{t('hero').btnContact}</a>
              <a href="#about" className="btn-tertiary">
                {useApp().lang === 'id' ? 'Kenalan dulu' : 'Get to know me'} <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative mx-auto w-full max-w-[350px]">
              <div className="tilt-r rounded-lg border border-on-surface/10 bg-surface p-3 shadow-paper">
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-sm bg-primary-90">
                  <div className="absolute inset-0 bg-dots opacity-70" />
                  <div className="relative">
                    <PixelSprite rows={SPRITES.smiley} color={ACCENT_HEX.primary} px={14} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-widest text-on-surface/60">
                    foto 4×6
                  </span>
                  <span className="absolute bottom-3 right-3 font-display text-[11px] text-primary/60">
                    pixel edition
                  </span>
                </div>
                <p className="pt-3 text-center font-display text-[18px] tracking-tight">
                  Faiz Zainuri
                </p>
              </div>

              <div
                className="floaty absolute -bottom-5 -left-5 rounded-full bg-tertiary px-4 py-2 font-display text-[13px] text-white shadow-paper"
                style={cssVars({ '--r': '-9deg' })}
              >
                est. 2021
              </div>
              <div
                className="floaty absolute -right-4 -top-4 rounded-lg border border-on-surface/10 bg-surface p-2 shadow-paper"
                style={cssVars({ '--r': '6deg' })}
              >
                <PixelSprite rows={SPRITES.heart} color={ACCENT_HEX.secondary} px={5} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-on-surface/10 bg-surface/60 py-3">
        <div className="marquee-track flex w-max whitespace-nowrap font-display text-[15px] uppercase tracking-[2px] text-on-surface/55">
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              className="flex items-center gap-6 pr-6"
              aria-hidden={setIndex === 1}
            >
              {MARQUEE_ITEMS.map((item, i) => (
                <Fragment key={`${setIndex}-${i}`}>
                  <span>{item}</span>
                  <span className="text-secondary">★</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}