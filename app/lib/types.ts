export type Accent = 'primary' | 'secondary' | 'tertiary';
export type Category = 'Banner' | 'Poster' | 'Feed' | 'Infografis';
export type TabKey = 'work' | 'academic' | 'org';

export interface Entry {
  title: string;
  org: string;
  period: string;
  desc: string;
  tools: string[];
}

export interface Project {
  title: string;
  category: Category;
  year: string;
  desc: string;
  tools: string[];
  accent: Accent;
  sprite: string[];
}

export interface ContactLink {
  label: string;
  value: string;
  href: string;
  sprite: string[];
  accent: Accent;
}