'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// --- 1. SETUP TRANSLATIONS ---
export type Language = 'id' | 'en';

const dictionary = {
  id: {
    nav: { about: 'Tentang', projects: 'Karya', contact: 'Kontak', cta: 'Ngobrol Yuk' },
    hero: { greeting: 'Halo, aku', role: 'Sekarang:', btnWork: 'Lihat Karya', btnContact: 'Ajak Kolaborasi' },
    theme: { light: 'Terang', dark: 'Gelap' }
  },
  en: {
    nav: { about: 'About', projects: 'Projects', contact: 'Contact', cta: "Let's Talk" },
    hero: { greeting: "Hi, I'm", role: 'Now:', btnWork: 'View Work', btnContact: 'Collaborate' },
    theme: { light: 'Light', dark: 'Dark' }
  }
};

type Translations = typeof dictionary.id;

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  lang: Language;
  toggleLang: () => void;
  t: (key: keyof Translations) => Translations[keyof Translations];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProviders({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [lang, setLang] = useState<Language>('id');
  const [mounted, setMounted] = useState(false);

  // Inisialisasi dari localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const savedLang = localStorage.getItem('lang') as Language | null;
    
    if (savedTheme) setTheme(savedTheme);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setTheme('dark');
    
    if (savedLang) setLang(savedLang);
    setMounted(true);
  }, []);

  // Efek ganti class di <html> untuk Tailwind
  useEffect(() => {
    if (!mounted) return;
    const root = window.document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('lang', lang);
  }, [lang, mounted]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const toggleLang = () => setLang((prev) => (prev === 'id' ? 'en' : 'id'));
  
  const t = (key: keyof Translations) => dictionary[lang][key];

  // SELALU bungkus children dengan Provider
  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, toggleLang, t }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom Hook agar mudah dipanggil di komponen lain
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProviders');
  return context;
}