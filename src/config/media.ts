/**
 * ============================================================================
 * CENTRAL DE MÍDIA E FOTOGRAFIAS — STEFANELLI ARQUITETURA & INTERIORES
 * ============================================================================
 *
 * Como trocar as fotos pelas imagens reais dos projetos:
 * 1. Coloque suas fotos na pasta `public/fotos/` (ex.: `public/fotos/alphaville-1/capa.jpg`)
 *    ou em `src/assets/images/`.
 * 2. Atualize apenas os caminhos abaixo (`cover` para a capa e `gallery` para fotos extras).
 * 3. Caso deixe `cover: undefined` (ou vazio), o site exibirá automaticamente a
 *    Prancha Técnica arquitetônica do projeto — sem imagens quebradas.
 *
 * Dica de caminhos no Vite:
 * - Arquivos em `public/fotos/` devem usar `${import.meta.env.BASE_URL}fotos/exemplo.webp`.
 * - Arquivos em `src/assets/images/` usam a função `image()` definida abaixo.
 */

const image = (fileName: string) => `${import.meta.env.BASE_URL}src/assets/images/${fileName}`;

export interface ProjectMediaConfig {
  cover?: string;
  gallery?: string[];
}

export const STUDIO_MEDIA = {
  /** Foto principal de abertura da página Home (recomendado: proporção 16:9 horizontal) */
  hero: image('hero_stefanelli_residence_1796956403768.webp'),

  /** Foto do escritório / mesa de materiais usada na Home e em Quem Somos (recomendado: 3:4 vertical) */
  atelier: image('studio_atelier_materials_1796956406365.webp'),

  /** Fotos dos 3 cards de atuação na página Home */
  disciplines: {
    Residencial: image('project_alphaville_residence_1796956404354.webp'),
    Comercial: image('project_clinica_klie_1796956404786.webp'),
    Corporativo: image('project_escritorio_corporativo_1796956405088.webp'),
  },

  /**
   * Fotos individuais de cada projeto.
   * Você pode adicionar quantas fotos quiser dentro de `gallery: [...]` para habilitar
   * a navegação entre fotos dentro da janela do projeto.
   */
  projects: {
    alphaville1: {
      cover: image('project_alphaville_residence_1796956404354.webp'),
      gallery: [
        image('project_alphaville_residence_1796956404354.webp'),
      ],
    },
    clinicaKlie: {
      cover: image('project_clinica_klie_1796956404786.webp'),
      gallery: [
        image('project_clinica_klie_1796956404786.webp'),
      ],
    },
    rolinoLeitao: {
      cover: image('project_escritorio_corporativo_1796956405088.webp'),
      gallery: [
        image('project_escritorio_corporativo_1796956405088.webp'),
      ],
    },
    chacaraOndina: {
      cover: image('project_chacara_ondina_1796956406915.webp'),
      gallery: [
        image('project_chacara_ondina_1796956406915.webp'),
      ],
    },
    saintPatrick: {
      cover: undefined,
      gallery: [],
    },
    clinicaInfantil: {
      cover: undefined,
      gallery: [],
    },
    arboSorocaba: {
      cover: undefined,
      gallery: [],
    },
    metaStudio: {
      cover: undefined,
      gallery: [],
    },
    academiaApice: {
      cover: undefined,
      gallery: [],
    },
  } satisfies Record<string, ProjectMediaConfig>,
};
