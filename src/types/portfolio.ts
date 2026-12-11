export type PageRoute = 'home' | 'projetos' | 'quem-somos' | 'contato';

export type ProjectCategory = 'Residencial' | 'Comercial' | 'Corporativo';

export type ProjectFilter = 'Todos' | ProjectCategory;

export interface MaterialSwatch {
  name: string;
  finish: string;
  hex: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  areaSqm: number;
  featured?: boolean;
  image?: string;
  gallery?: string[];
  imageAlt: string;
  blueprintVariant: 'residence' | 'clinic' | 'studio' | 'pavilion' | 'fitness';
  summary: string;
  concept: string;
  scope: string[];
  materials: MaterialSwatch[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  specialties: string[];
}

export interface ProcessStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}
