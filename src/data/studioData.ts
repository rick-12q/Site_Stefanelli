import { STUDIO_MEDIA } from '../config/media';
import { ProcessStage, ProjectItem, TeamMember } from '../types/portfolio';

export const STUDIO_INFO = {
  brand: 'STEFANELLI',
  legalName: 'Stefanelli — Arquitetura & Design de Interiores',
  tagline: 'Traduza sua essência em cada espaço.',
  subtitle: 'Arquitetura e interiores com identidade, técnica e cuidado em cada detalhe. Sorocaba e região.',
  address: {
    street: 'Av. Washington Luiz, 685',
    neighborhood: 'Jardim Emília',
    city: 'Sorocaba - SP',
    cep: '18031-000',
  },
  contacts: {
    phonePrimary: '+55 15 98133-7903',
    phoneSecondary: '+55 15 99763-6229',
    whatsappUrl: 'https://wa.me/5515981337903',
    email: 'francine@stefanelliassociados.com.br',
    instagramHandle: '@stefanelli.interiores',
    instagramUrl: 'https://www.instagram.com/stefanelli.interiores?utm_source=ig_web_button_share_sheet&jplx=ZDNlZDc0MzIxNw==',
  },
  metrics: [
    { value: '20+', label: 'Anos de experiência' },
    { value: '140+', label: 'Projetos realizados' },
    { value: '3', label: 'Áreas de atuação' },
    { value: '100%', label: 'Acompanhamento próximo' },
  ],
};

export const HERO_IMAGE = STUDIO_MEDIA.hero;
export const ATELIER_IMAGE = STUDIO_MEDIA.atelier;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'alphaville-1-sorocaba',
    code: '01',
    title: 'Alphaville 1 Sorocaba',
    category: 'Residencial',
    location: 'Sorocaba, SP',
    year: '2024',
    areaSqm: 540,
    featured: true,
    image: STUDIO_MEDIA.projects.alphaville1.cover,
    gallery: STUDIO_MEDIA.projects.alphaville1.gallery,
    imageAlt: 'Fachada contemporânea e estar integrado da residência Alphaville 1 Sorocaba ao entardecer',
    blueprintVariant: 'residence',
    summary:
      'Residência contemporânea em concreto, pedra natural e grandes planos de vidro.',
    concept:
      'Living, varanda gourmet e piscina se conectam em uma composição aberta à luz natural.',
    scope: ['Projeto Arquitetônico', 'Design de Interiores', 'Luminotécnica', 'Gestão de Obra'],
    materials: [
      { name: 'Travertino Romano', finish: 'Levigado', hex: '#DDD4C6' },
      { name: 'Concreto Ripado', finish: 'Natural', hex: '#8F8B84' },
      { name: 'Nogueira Americana', finish: 'Acetinado', hex: '#5D402C' },
    ],
  },
  {
    id: 'clinica-klie',
    code: '02',
    title: 'Clínica Klie',
    category: 'Comercial',
    location: 'Sorocaba, SP',
    year: '2024',
    areaSqm: 280,
    featured: true,
    image: STUDIO_MEDIA.projects.clinicaKlie.cover,
    gallery: STUDIO_MEDIA.projects.clinicaKlie.gallery,
    imageAlt: 'Recepção minimalista da Clínica Klie com balcão curvo em travertino canelado e bronze',
    blueprintVariant: 'clinic',
    summary:
      'Clínica de saúde e estética com curvas orgânicas, luz indireta e materiais naturais.',
    concept:
      'Uma atmosfera acolhedora, com circulação funcional entre recepção e salas de atendimento.',
    scope: ['Arquitetura Comercial', 'Design de Interiores', 'Marcenaria Sob Medida', 'Consultoria de Mobiliário'],
    materials: [
      { name: 'Calcário Canelado', finish: 'Fosco', hex: '#D8CEBF' },
      { name: 'Latão Champagne', finish: 'Escovado', hex: '#C79E73' },
      { name: 'Linho Taupe', finish: 'Trama Natural', hex: '#9E9082' },
    ],
  },
  {
    id: 'rolino-leitao-advogados',
    code: '03',
    title: 'Rolino & Leitão Advogados',
    category: 'Corporativo',
    location: 'Sorocaba, SP',
    year: '2024',
    areaSqm: 360,
    featured: true,
    image: STUDIO_MEDIA.projects.rolinoLeitao.cover,
    gallery: STUDIO_MEDIA.projects.rolinoLeitao.gallery,
    imageAlt: 'Sala de reuniões do escritório Rolino & Leitão Advogados com divisórias de vidro canelado bronze',
    blueprintVariant: 'studio',
    summary:
      'Escritório jurídico contemporâneo, com privacidade e integração da luz natural.',
    concept:
      'Madeira escura, pedra natural e espaços pensados para foco e confidencialidade.',
    scope: ['Layout Corporativo', 'Acústica & Divisórias', 'Design de Interiores', 'Iluminação Técnica'],
    materials: [
      { name: 'Carvalho Ebanizado', finish: 'Poro Aberto', hex: '#382C25' },
      { name: 'Vidro Canelado Bronze', finish: 'Fumê', hex: '#7A634C' },
      { name: 'Pedra Limestone', finish: 'Escovado', hex: '#C9C0B3' },
    ],
  },
  {
    id: 'chacara-ondina-sorocaba',
    code: '04',
    title: 'Chácara Ondina Sorocaba',
    category: 'Residencial',
    location: 'Sorocaba, SP',
    year: '2023',
    areaSqm: 470,
    featured: true,
    image: STUDIO_MEDIA.projects.chacaraOndina.cover,
    gallery: STUDIO_MEDIA.projects.chacaraOndina.gallery,
    imageAlt: 'Varanda gourmet com pergolado de madeira e pedra natural na Chácara Ondina Sorocaba',
    blueprintVariant: 'pavilion',
    summary:
      'Área gourmet integrada ao jardim, com pergolado em madeira natural.',
    concept:
      'Pedra, madeira e tecidos naturais aproximam a casa do paisagismo.',
    scope: ['Reforma Residencial', 'Área Gourmet & Lazer', 'Design de Interiores', 'Curadoria de Mobiliário'],
    materials: [
      { name: 'Pedra Natural Rústica', finish: 'Serrada', hex: '#B9A487' },
      { name: 'Madeira Cumaru', finish: 'Natural', hex: '#6D4B34' },
      { name: 'Tecido Náutico Areia', finish: 'Impermeável', hex: '#E6DFD3' },
    ],
  },
  {
    id: 'saint-patrick-sorocaba',
    code: '05',
    title: 'Saint Patrick Sorocaba',
    category: 'Residencial',
    location: 'Sorocaba, SP',
    year: '2023',
    areaSqm: 410,
    image: STUDIO_MEDIA.projects.saintPatrick.cover,
    gallery: STUDIO_MEDIA.projects.saintPatrick.gallery,
    blueprintVariant: 'residence',
    imageAlt: 'Prancha arquitetônica e estudo espacial da residência Saint Patrick Sorocaba',
    summary:
      'Interiores residenciais com ambientes integrados, adega e suíte master.',
    concept:
      'Texturas naturais e iluminação cênica criam diferentes atmosferas ao longo do dia.',
    scope: ['Design de Interiores', 'Marcenaria Executiva', 'Luminotécnica', 'Produção Final'],
    materials: [
      { name: 'Lâmina Freijó', finish: 'Matte', hex: '#9D7752' },
      { name: 'Mármore Taj Mahal', finish: 'Polido', hex: '#E8DFD1' },
      { name: 'Bronze Oxidado', finish: 'Escovado', hex: '#5F5440' },
    ],
  },
  {
    id: 'clinica-infantil',
    code: '06',
    title: 'Clínica Infantil',
    category: 'Comercial',
    location: 'Sorocaba, SP',
    year: '2023',
    areaSqm: 215,
    image: STUDIO_MEDIA.projects.clinicaInfantil.cover,
    gallery: STUDIO_MEDIA.projects.clinicaInfantil.gallery,
    blueprintVariant: 'clinic',
    imageAlt: 'Prancha arquitetônica da Clínica Infantil com setorização lúdica e ergonômica',
    summary:
      'Clínica pediátrica acolhedora, com formas suaves e escala pensada para crianças.',
    concept:
      'Consultórios funcionais, materiais de fácil manutenção e espera interativa.',
    scope: ['Arquitetura Comercial', 'Ergonomia Infantil', 'Marcenaria Segura', 'Sinalização Espacial'],
    materials: [
      { name: 'Sálvia Mineral', finish: 'Acetinado', hex: '#9AA89B' },
      { name: 'Pinus Tratado', finish: 'Natural', hex: '#D8BE9B' },
      { name: 'Terrazzo Claro', finish: 'Fosco', hex: '#ECE7DF' },
    ],
  },
  {
    id: 'arbo-sorocaba',
    code: '07',
    title: 'Arbo Sorocaba',
    category: 'Comercial',
    location: 'Sorocaba, SP',
    year: '2024',
    areaSqm: 310,
    image: STUDIO_MEDIA.projects.arboSorocaba.cover,
    gallery: STUDIO_MEDIA.projects.arboSorocaba.gallery,
    blueprintVariant: 'pavilion',
    imageAlt: 'Estudo arquitetônico do empreendimento comercial Arbo Sorocaba',
    summary:
      'Ambiente comercial biofílico, com madeira, vegetação e luz natural.',
    concept:
      'Circulação fluida entre atendimento, lounge e áreas de exposição.',
    scope: ['Conceito Comercial', 'Design Biofílico', 'Detalhamento Executivo', 'Acompanhamento'],
    materials: [
      { name: 'Tauari Natural', finish: 'Verniz Fosco', hex: '#B48E65' },
      { name: 'Basalto Escovado', finish: 'Antiderrapante', hex: '#4B4845' },
      { name: 'Cobre Envelhecido', finish: 'Patina', hex: '#A36930' },
    ],
  },
  {
    id: 'meta-studio',
    code: '08',
    title: 'Meta Studio',
    category: 'Corporativo',
    location: 'Sorocaba, SP',
    year: '2024',
    areaSqm: 240,
    image: STUDIO_MEDIA.projects.metaStudio.cover,
    gallery: STUDIO_MEDIA.projects.metaStudio.gallery,
    blueprintVariant: 'studio',
    imageAlt: 'Planta executiva e layout técnico do ambiente corporativo Meta Studio',
    summary:
      'Estúdio corporativo com áreas colaborativas e cabines acústicas.',
    concept:
      'Infraestrutura aparente, conforto acústico e espaços de pausa.',
    scope: ['Arquitetura Corporativa', 'Layout Dinâmico', 'Projeto Luminotécnico', 'Gestão de Fornecedores'],
    materials: [
      { name: 'Aço Corten Pintado', finish: 'Microtextura', hex: '#342F2D' },
      { name: 'Feltro Acústico', finish: 'Grafite', hex: '#524E4B' },
      { name: 'Carvalho Claro', finish: 'Natural', hex: '#CBB292' },
    ],
  },
  {
    id: 'academia-apice',
    code: '09',
    title: 'Academia Ápice',
    category: 'Corporativo',
    location: 'Sorocaba, SP',
    year: '2023',
    areaSqm: 680,
    image: STUDIO_MEDIA.projects.academiaApice.cover,
    gallery: STUDIO_MEDIA.projects.academiaApice.gallery,
    blueprintVariant: 'fitness',
    imageAlt: 'Estudo de setorização e iluminação da Academia Ápice em Sorocaba',
    summary:
      'Academia com iluminação arquitetônica, vestiários e áreas funcionais integradas.',
    concept:
      'Superfícies escuras e luz quente valorizam os ambientes de treino.',
    scope: ['Projeto Corporativo', 'Setorização Funcional', 'Vestiários & Spa', 'Iluminação Cênica'],
    materials: [
      { name: 'Piso Emborrachado Técnico', finish: 'Preto Fosco', hex: '#1F1D20' },
      { name: 'Porcelanato Corten', finish: 'Natural', hex: '#7D4E31' },
      { name: 'Perfil LED Linear', finish: '2700K', hex: '#E3B987' },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'francine-stefanelli',
    name: 'Francine Stefanelli',
    role: 'Fundadora & Designer de Interiores',
    credentials: '20+ anos de atuação · Membro ABD (Associação Brasileira de Design)',
    bio: 'Com mais de 20 anos de atuação, conduz projetos de interiores da concepção à entrega. Une sensibilidade estética e gestão de obras para traduzir a identidade de cada cliente.',
    specialties: [
      'Direção Criativa',
      'Design de Interiores Autoral',
      'Curadoria de Mobiliário Assinado',
      'Gestão Completa de Obras',
    ],
  },
  {
    id: 'larissa-andrade',
    name: 'Larissa Andrade',
    role: 'Arquiteta & Sócia',
    credentials: 'Arquiteta pela Universidade de Sorocaba · Pós-graduação em Engenharia Civil pela Facens',
    bio: 'Integra arquitetura, engenharia e interiores com precisão técnica, visão estrutural e atenção à funcionalidade de cada espaço.',
    specialties: [
      'Projetos Arquitetônicos',
      'Compatibilização Técnica',
      'Engenharia & Execução',
      'Ergonomia Espacial',
    ],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Escuta & Essência',
    subtitle: 'Imersão no estilo de vida e nos objetivos',
    description:
      'Ouvimos suas necessidades, rotina, referências e orçamento para definir o ponto de partida.',
    deliverables: ['Briefing aprofundado', 'Levantamento métrico', 'Estudo de viabilidade'],
  },
  {
    number: '02',
    title: 'Conceito & Volumetria',
    subtitle: 'Identidade espacial e materialidade',
    description:
      'Apresentamos conceito, layout e materiais em estudos tridimensionais.',
    deliverables: ['Estudo preliminar', 'Moodboard de materiais', 'Perspectivas 3D'],
  },
  {
    number: '03',
    title: 'Detalhamento Executivo',
    subtitle: 'Precisão construtiva sem improvisos',
    description:
      'Detalhamos os projetos e compatibilizamos as disciplinas para uma execução precisa.',
    deliverables: ['Plantas executivas', 'Detalhamento de marcenaria', 'Memorial descritivo'],
  },
  {
    number: '04',
    title: 'Gestão & Entrega',
    subtitle: 'Do canteiro à produção final',
    description:
      'Acompanhamos a obra e os acabamentos até a entrega do ambiente.',
    deliverables: ['Visitas técnicas', 'Curadoria de mobiliário', 'Ambientação final'],
  },
];
