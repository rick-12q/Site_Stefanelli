/**
 * CENTRAL DE FOTOGRAFIAS — STEFANELLI
 * Para trocar uma foto, substitua o arquivo de mesmo nome em public/fotos.
 * Consulte public/fotos/INSTRUCOES.md.
 */
const photo = (fileName: string) => `${import.meta.env.BASE_URL}fotos/${fileName}`;
export interface ProjectMediaConfig { cover?: string; gallery?: string[]; }
export const STUDIO_MEDIA = {
  hero: photo('capa-home.webp'),
  atelier: photo('atelier.webp'),
  disciplines: {
    Residencial: photo('residencial-alphaville.webp'),
    Comercial: photo('comercial-clinica-klie.webp'),
    Corporativo: photo('corporativo-rolino-leitao.webp'),
  },
  projects: {
    alphaville1: { cover: photo('residencial-alphaville.webp'), gallery: [photo('residencial-alphaville.webp')] },
    clinicaKlie: { cover: photo('comercial-clinica-klie.webp'), gallery: [photo('comercial-clinica-klie.webp')] },
    rolinoLeitao: { cover: photo('corporativo-rolino-leitao.webp'), gallery: [photo('corporativo-rolino-leitao.webp')] },
    chacaraOndina: { cover: photo('residencial-chacara-ondina.webp'), gallery: [photo('residencial-chacara-ondina.webp')] },
    saintPatrick: { cover: photo('saint-patrick.webp'), gallery: [photo('saint-patrick.webp')] },
    clinicaInfantil: { cover: photo('clinica-infantil.webp'), gallery: [photo('clinica-infantil.webp')] },
    arboSorocaba: { cover: photo('arbo-sorocaba.webp'), gallery: [photo('arbo-sorocaba.webp')] },
    metaStudio: { cover: photo('meta-studio.webp'), gallery: [photo('meta-studio.webp')] },
    academiaApice: { cover: photo('academia-apice.webp'), gallery: [photo('academia-apice.webp')] },
  } satisfies Record<string, ProjectMediaConfig>,
};
