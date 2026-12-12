import type { Category, ContactLink, Entry, Project, TabKey } from './types';
import { SPRITES } from './sprites';

export const ENTRIES: Record<TabKey, Entry[]> = {
  work: [
    {
      title: 'Fullstack Developer Intern',
      org: 'PT Digital Karya Nusantara',
      period: '2024 — 2025',
      desc: 'Membangun dan memelihara modul dashboard internal menggunakan React + TypeScript, serta merapikan komponen UI agar konsisten dengan design system tim.',
      tools: ['TypeScript', 'React', 'Tailwind', 'Figma'],
    },
    {
      title: 'Freelance Graphic Designer',
      org: 'Berbagai klien & komunitas',
      period: '2023 — Sekarang',
      desc: 'Mengerjakan poster, banner acara, feed Instagram, dan infografis untuk kebutuhan kampus, komunitas, dan UMKM. Fokus pada visual yang komunikatif dan mudah dibaca.',
      tools: ['Canva', 'Figma', 'Pixellab', 'Photoshop'],
    },
  ],
  academic: [
    {
      title: 'D4 Teknik Informatika',
      org: 'Politeknik Negeri — Jurusan Teknologi Informasi',
      period: '2021 — 2025',
      desc: 'Mendalami rekayasa perangkat lunak, UI/UX, dan multimedia. Aktif mengerjakan project mata kuliah berbasis web serta desain antarmuka.',
      tools: ['GPA 3.7', 'UI/UX', 'Web Dev', 'Multimedia'],
    },
    {
      title: 'Asisten Praktikum Multimedia',
      org: 'Laboratorium Multimedia Kampus',
      period: '2023 — 2024',
      desc: 'Mendampingi mahasiswa dalam praktikum desain grafis dan pengolahan citra digital, serta menyusun modul praktikum yang ringkas dan mudah diikuti.',
      tools: ['Mentoring', 'Desain Grafis', 'Modul Ajar'],
    },
  ],
  org: [
    {
      title: 'Staff PDD (Publikasi, Dokumentasi & Desain)',
      org: 'Himpunan Mahasiswa Teknologi Informasi',
      period: '2023 — 2024',
      desc: 'Menyusun konsep visual, membuat banner dan feed acara, serta mendokumentasikan seluruh rangkaian kegiatan dari pra-acara sampai pasca-acara.',
      tools: ['Banner', 'Feed', 'Dokumentasi', 'Canva'],
    },
    {
      title: 'Staff Humas',
      org: 'BEM Fakultas',
      period: '2022 — 2023',
      desc: 'Menjadi jembatan komunikasi antara kepanitiaan dan peserta, mengelola informasi acara, serta menyusun copywriting untuk publikasi media sosial.',
      tools: ['Komunikasi', 'Copywriting', 'Media Sosial'],
    },
    {
      title: 'Wakoor Perlengkapan',
      org: 'Kepanitiaan Event Kampus',
      period: '2022',
      desc: 'Mengatur kebutuhan logistik dan perlengkapan acara, koordinasi dengan divisi lain, serta memastikan kebutuhan teknis lapangan terpenuhi tepat waktu.',
      tools: ['Logistik', 'Koordinasi', 'Manajemen Acara'],
    },
  ],
};

export const PROJECTS: Project[] = [
  {
    title: 'Banner Dies Natalis 2025',
    category: 'Banner',
    year: '2025',
    desc: 'Banner utama acara dies natalis dengan komposisi tegas dan aksen pixel-art di sudut kanvas.',
    tools: ['Figma', 'Pixellab'],
    accent: 'primary',
    sprite: SPRITES.star,
  },
  {
    title: 'Poster Pameran Karya',
    category: 'Poster',
    year: '2024',
    desc: 'Poster pameran dengan gaya scrapbook, potongan kertas miring, dan tipografi display yang playful.',
    tools: ['Canva', 'Photoshop'],
    accent: 'secondary',
    sprite: SPRITES.smiley,
  },
  {
    title: 'Feed Kategori Proker',
    category: 'Feed',
    year: '2024',
    desc: 'Rangkaian feed Instagram untuk memperkenalkan kategori program kerja dengan label warna yang konsisten.',
    tools: ['Canva', 'Figma'],
    accent: 'tertiary',
    sprite: SPRITES.heart,
  },
  {
    title: 'Infografis Data Angkatan',
    category: 'Infografis',
    year: '2024',
    desc: 'Infografis ringkas berisi data angkatan, disusun dengan hierarki jelas agar mudah dipindai.',
    tools: ['Figma', 'Illustrator'],
    accent: 'primary',
    sprite: SPRITES.bolt,
  },
  {
    title: 'Banner Open Recruitment',
    category: 'Banner',
    year: '2024',
    desc: 'Banner rekrutmen anggota baru dengan CTA yang menonjol dan ilustrasi pixel yang ramah.',
    tools: ['Pixellab', 'Canva'],
    accent: 'secondary',
    sprite: SPRITES.ghost,
  },
  {
    title: 'Dokumentasi & Feed Event',
    category: 'Feed',
    year: '2023',
    desc: 'Kurasi foto dokumentasi acara yang dikemas dalam bingkai polaroid dan grid kolase media sosial.',
    tools: ['Lightroom', 'Canva'],
    accent: 'tertiary',
    sprite: SPRITES.camera,
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  {
    label: 'Email',
    value: 'faiz.zainuri@email.com',
    href: 'mailto:faiz.zainuri@email.com',
    sprite: SPRITES.mail,
    accent: 'primary',
  },
  {
    label: 'Instagram',
    value: '@faizzainuri',
    href: 'https://instagram.com/',
    sprite: SPRITES.camera,
    accent: 'secondary',
  },
  {
    label: 'LinkedIn',
    value: 'in/faizzainuri',
    href: 'https://linkedin.com/',
    sprite: SPRITES.star,
    accent: 'primary',
  },
  {
    label: 'WhatsApp',
    value: '+62 812-3456-7890',
    href: 'https://wa.me/6281234567890',
    sprite: SPRITES.heart,
    accent: 'tertiary',
  },
];

export const ROLES: string[] = [
  'Graphic Designer',
  'PDD Enthusiast',
  'Fullstack Developer',
  'Pixel Art Lover',
];

export const MARQUEE_ITEMS: string[] = [
  'PIXEL ART', 'PDD', 'POSTER', 'BANNER', 'INFOGRAFIS',
  'DOKUMENTASI', 'FIGMA', 'CANVA', 'PIXELLAB', 'TYPESCRIPT',
];

export const CATEGORIES: Array<Category | 'Semua'> = [
  'Semua', 'Banner', 'Poster', 'Feed', 'Infografis',
];