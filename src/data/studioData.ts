import { STUDIO_MEDIA } from '../config/media';
import { ProcessStage, ProjectItem, TeamMember } from '../types/portfolio';

export const STUDIO_INFO = {
  brand: 'STEFANELLI',
  legalName: 'Stefanelli — Arquitetura & Design de Interiores',
  tagline: 'Traduza sua essência em cada espaço.',
  subtitle:
    'Projetos de arquitetura e design de interiores que unem técnica construtiva, ergonomia e sofisticação atemporal em Sorocaba e região.',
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
    instagramHandle: '@stefanelli.arqdesign',
    instagramUrl: 'https://www.instagram.com/stefanelli.arqdesign',
  },
  metrics: [
    { value: '20+', label: 'Anos de atuação em interiores e arquitetura' },
    { value: '140+', label: 'Projetos entregues da concepção à obra' },
    { value: '3', label: 'Núcleos: Residencial, Comercial e Corporativo' },
    { value: '100%', label: 'Acompanhamento técnico personalizado' },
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
      'Residência unifamiliar marcada pela pureza volumétrica entre concreto aparente, pedra natural e panos de vidro em pé-direito duplo.',
    concept:
      'O partido arquitetônico integra living, varanda gourmet e piscina em um eixo contínuo de luz natural, equilibrando monumentalidade e acolhimento familiar.',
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
      'Clínica de saúde e estética desenhada para despertar serenidade imediata por meio de curvas orgânicas, iluminação indireta e superfícies minerais.',
    concept:
      'Substituímos a frieza clínica tradicional por uma atmosfera sensorial de hotelaria boutique, com fluxo técnico rigoroso entre recepção e salas de atendimento.',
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
      'Sede jurídica de linguagem sóbria e contemporânea, onde divisórias em vidro canelado bronze garantem privacidade acústica sem perder fluidez luminosa.',
    concept:
      'A madeira escura e a pedra natural conferem autoridade institucional, enquanto o desenho ergonômico das estações favorece foco e confidencialidade.',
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
      'Pavilhão gourmet e área de convivência abraçados pela vegetação nativa, com pergolado em madeira maciça que filtra o sol da tarde.',
    concept:
      'Materiais rústicos de alta durabilidade — pedra moledo, teca e linho — criam uma transição gentil entre a arquitetura da casa e o paisagismo.',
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
      'Projeto completo de interiores residenciais focado em integração social, adega climatizada e suíte master com marcenaria arquitetônica.',
    concept:
      'Paleta monocromática aquecida por texturas táteis de couro, lâmina natural e iluminação cênica programável para diferentes momentos do dia.',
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
      'Espaço pediátrico concebido para reduzir a ansiedade infantil por meio de escalas proporcionais, cantos arredondados e cores suaves.',
    concept:
      'Cada consultório conta uma narrativa acolhedora com materiais laváveis de alta performance, iluminação confortável e setor de espera interativo.',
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
      'Ambiente comercial biofílico onde madeira, vegetação interna e grandes aberturas promovem permanência agradável e identidade memorável.',
    concept:
      'A circulação foi desenhada como um percurso sensorial entre áreas de atendimento, lounge de café e expositores integrados à estrutura.',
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
      'Estúdio criativo e corporativo com estações colaborativas modulares, cabines acústicas e estética industrial refinada.',
    concept:
      'Equilíbrio preciso entre infraestrutura aparente organizada, forro acústico em nuvem e áreas de descompressão com mobiliário assinado.',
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
      'Complexo de treinamento de alto padrão com iluminação linear arquitetônica, vestiários tipo spa e zonas funcionais integradas.',
    concept:
      'O contraste entre superfícies escuras foscas e feixes de luz quente orienta a energia dos treinos e valoriza a arquitetura do espaço.',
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
    bio: 'Sorocabana, atua há mais de duas décadas no desenvolvimento e na gestão completa de projetos, da concepção à entrega final. Pioneira no varejo de mobiliários assinados em Sorocaba, alia amor pela profissão e sensibilidade estética para traduzir a identidade de cada cliente em espaços singulares.',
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
    bio: 'Uniu-se ao escritório Stefanelli trazendo precisão técnica, visão estrutural e repertório contemporâneo. Na sociedade com Francine, expandiu os horizontes do estúdio ao integrar Arquitetura e Engenharia Civil ao Design de Interiores, garantindo obras funcionais, ergonômicas e belas.',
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
      'Cada projeto começa pela escuta atenta. Mapeamos rotinas, desejos estéticos, necessidades técnicas e orçamento para traduzir a personalidade do cliente desde o primeiro traço.',
    deliverables: ['Briefing aprofundado', 'Levantamento métrico', 'Estudo de viabilidade'],
  },
  {
    number: '02',
    title: 'Conceito & Volumetria',
    subtitle: 'Identidade espacial e materialidade',
    description:
      'Definimos o partido arquitetônico, fluxos ergonômicos e paleta sensorial de pedras, madeiras, metais e tecidos, apresentados com modelagem tridimensional realista.',
    deliverables: ['Estudo preliminar', 'Moodboard de materiais', 'Perspectivas 3D'],
  },
  {
    number: '03',
    title: 'Detalhamento Executivo',
    subtitle: 'Precisão construtiva sem improvisos',
    description:
      'Elaboramos cadernos técnicos completos de marcenaria, luminotécnica, marmoraria, paginação e compatibilização com engenharia para execução fiel em obra.',
    deliverables: ['Plantas executivas', 'Detalhamento de marcenaria', 'Memorial descritivo'],
  },
  {
    number: '04',
    title: 'Gestão & Entrega',
    subtitle: 'Do canteiro à produção final',
    description:
      'Acompanhamos fornecedores, cronograma e acabamentos no local, culminando na curadoria de mobiliário e decoração para entregar um espaço pronto para ser vivido.',
    deliverables: ['Visitas técnicas', 'Curadoria de mobiliário', 'Ambientação final'],
  },
];
