'use client';

import { useEffect, useState } from 'react';
import { PixelSprite } from './PixelSprite';
import { ACCENT_HEX, SPRITES } from '@/app/lib/sprites';
import { useApp } from '@/app/providers/AppProviders'; // <-- Import hook
import { ThemeToggle, LanguageToggle } from './Toggles'; // <-- Import komponen

const NAV_LINKS = [
  { href: '#about', key: 'about' as const},
  { href: '#projects', key: 'projects' as const},
  { href: '#contact', key: 'contact' as const},
];

export function Navbar() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);

      const sections = document.querySelectorAll<HTMLElement>('section[id]');
      let currentId = '';
      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 140) currentId = section.id;
      });
      setActive(currentId);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <div
        className="fixed left-0 top-0 z-[60] h-1 bg-primary transition-[width] duration-100"
        style={{ width: `${progress}%` }}
      />
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 max-w-6xl px-5">
          <nav className="flex items-center justify-between gap-4 rounded-xl border border-on-surface/10 bg-surface/90 px-4 py-3 shadow-paper backdrop-blur">
            <a href="#hero" className="flex items-center gap-2.5" onClick={closeMenu}>
              <PixelSprite rows={SPRITES.star} color={ACCENT_HEX.primary} px={3} />
              <span className="font-display text-[18px] tracking-tight">
                Faiz<span className="text-primary">.</span>
              </span>
            </a>

            <ul className="hidden items-center gap-1 text-[14px] font-semibold md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    className={`nav-link ${active === link.href.slice(1) ? 'is-active' : ''}`}
                    href={link.href}
                  >
                    {t('nav')[link.key]}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <LanguageToggle />
              <ThemeToggle />
              
              <a href="#contact" className="btn-primary hidden h-9 text-[14px] md:inline-flex ml-2">
                {t('nav').cta}
              </a>

              <button
                onClick={() => setOpen((v) => !v)}
                className="grid h-9 w-9 place-items-center rounded-md border border-on-surface/15 md:hidden ml-1"
                aria-label="Buka menu"
              >
                <span className="pointer-events-none grid gap-1">
                  <span className="block h-0.5 w-4 bg-on-surface" />
                  <span className="block h-0.5 w-4 bg-on-surface" />
                  <span className="block h-0.5 w-4 bg-on-surface" />
                </span>
              </button>
            </div>
          </nav>

          {open && (
            <div className="mt-2 overflow-hidden rounded-xl border border-on-surface/10 bg-surface p-2 shadow-paper md:hidden">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block rounded-md px-3 py-2.5 text-[15px] font-semibold hover:bg-primary-90"
                >
                  {t('nav')[link.key]}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
    </>
  );
}