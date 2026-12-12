'use client';

import { useApp } from '@/app/providers/AppProviders';
import { PixelSprite } from './PixelSprite';

// Sprite Matahari (Sun) & Bulan (Moon)
const SPRITES = {
  sun: [
    '00011000', '01011010', '00111100', '11111111',
    '11111111', '00111100', '01011010', '00011000'
  ],
  moon: [
    '00011000', '00111100', '01111110', '11111100',
    '11111100', '01111110', '00111100', '00011000'
  ]
};

export function ThemeToggle() {
  const { theme, toggleTheme } = useApp();

  return (
    <button
      onClick={toggleTheme}
      className="grid h-9 w-9 place-items-center rounded-md border border-on-surface/15 bg-surface transition hover:bg-primary-90 hover:text-primary"
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? (
        <PixelSprite rows={SPRITES.moon} color="currentColor" px={2} />
      ) : (
        <PixelSprite rows={SPRITES.sun} color="currentColor" px={2} />
      )}
    </button>
  );
}

export function LanguageToggle() {
  const { lang, toggleLang } = useApp();

  return (
    <button
      onClick={toggleLang}
      className="flex h-9 items-center justify-center rounded-md border border-on-surface/15 bg-surface px-3 text-[13px] font-bold uppercase transition hover:bg-primary-90 hover:text-primary"
      aria-label="Toggle Language"
    >
      {lang === 'id' ? 'EN' : 'ID'}
    </button>
  );
}