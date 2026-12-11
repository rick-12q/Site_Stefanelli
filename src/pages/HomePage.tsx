import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { ATELIER_IMAGE, HERO_IMAGE, PROCESS_STAGES, PROJECTS, STUDIO_INFO } from '../data/studioData';
import { PageRoute, ProjectCategory, ProjectItem } from '../types/portfolio';
import { GlassPanel } from '../components/ui/GlassPanel';
import { ProjectCard } from '../components/ui/ProjectCard';

interface HomePageProps {
  onNavigate: (page: PageRoute, category?: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const DISCIPLINES: {
  category: ProjectCategory;
  index: string;
  title: string;
  description: string;
  image: string;
}[] = [
  {
    category: 'Residencial',
    index: '01',
    title: 'Residencial',
    description:
      'Casas contemporâneas, reformas autorais e interiores desenhados para a intimidade de cada família.',
    image: STUDIO_MEDIA.disciplines.Residencial,
  },
  {
    category: 'Comercial',
    index: '02',
    title: 'Comercial',
    description:
      'Clínicas, lojas e espaços sensoriais que traduzem posicionamento de marca em experiência espacial.',
    image: STUDIO_MEDIA.disciplines.Comercial,
  },
  {
    category: 'Corporativo',
    index: '03',
    title: 'Corporativo',
    description:
      'Escritórios executivos e ambientes de trabalho que equilibram acústica, ergonomia e autoridade.',
    image: STUDIO_MEDIA.disciplines.Corporativo,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const activeStage = PROCESS_STAGES[activeStageIndex] ?? PROCESS_STAGES[0];

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION — Wine-obsidian scrim with luminous champagne gold glassmorphic centerpiece */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] w-full overflow-hidden bg-[#160C10] flex items-end pb-14 pt-32 sm:pb-20 lg:pb-24"
      >
        <motion.div
          style={{ y: heroImageY }}
          className="absolute inset-0 will-change-transform"
          aria-hidden="true"
        >
          <img
            src={HERO_IMAGE}
            alt="Estar contemporâneo assinado por Stefanelli com travertino, madeira ripada e iluminação dourada"
            referrerPolicy="no-referrer"
            className="h-[112%] w-full object-cover object-center"
          />
        </motion.div>

        {/* Measured wine-obsidian contrast scrims */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C10]/92 via-[#160C10]/45 to-[#160C10]/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D0D17]/75 via-[#160C10]/25 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <GlassPanel variant="dark" className="p-7 sm:p-10 lg:p-12">
                <p className="text-xs sm:text-sm font-medium text-[#DFBE7D]">
                  Arquitetura &amp; Design de Interiores · Sorocaba, SP
                </p>

                <h1 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[62px] font-medium leading-[1.06] tracking-tight text-[#F8F5F1]">
                  Traduza sua essência em cada espaço.
                </h1>

                <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#E6DCE0]">
                  {STUDIO_INFO.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('projetos')}
                    className="focus-ring-dark inline-flex items-center gap-2.5 rounded-xl bg-[#DFBE7D] px-6 py-3.5 text-sm font-semibold text-[#160C10] hover:bg-[#EBD099] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explorar Projetos
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('quem-somos')}
                    className="focus-ring-dark inline-flex items-center gap-2 rounded-xl border border-[#DFBE7D]/35 bg-[#6B1D2F]/55 px-5 py-3.5 text-sm font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:bg-[#6B1D2F]/85 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Conhecer o Escritório
                  </button>
                </div>
              </GlassPanel>
            </motion.div>

            {/* Right architectural index card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block lg:col-span-4"
            >
              <GlassPanel variant="dark" className="p-6">
                <div className="flex items-center justify-between text-xs text-[#DFBE7D]">
                  <span>Em destaque</span>
                  <span className="font-numeric">01 / 09</span>
                </div>
                <h2 className="mt-3 font-editorial text-2xl font-medium text-[#F8F5F1]">
                  Alphaville 1 Sorocaba
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#D8CBD0]">
                  Concreto aparente, travertino levigado e pé-direito duplo integrados ao jardim.
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProject(PROJECTS[0])}
                  className="focus-ring-dark mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE7D] hover:text-[#F8F5F1] transition-colors cursor-pointer"
                >
                  Ver ficha do projeto
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </GlassPanel>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. METRICS STRIP — Full-width architectural numbers below hero */}
      <section className="border-b border-[#6B1D2F]/14 bg-[#EFE9E1]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-6 py-10 sm:px-8 lg:grid-cols-4 lg:px-10">
          {STUDIO_INFO.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-numeric text-3xl sm:text-4xl font-semibold tracking-tight text-[#6B1D2F]">
                {metric.value}
              </span>
              <span className="mt-1.5 text-xs sm:text-sm leading-snug text-[#473239]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. TRIAD OF DISCIPLINES — Residencial / Comercial / Corporativo */}
      <section className="py-20 sm:py-24 bg-[#F8F5F1] architectural-grid-bg">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
                Frentes de Atuação
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-[#1D1216]">
                Arquitetura que conecta forma, técnica e bem-estar.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#473239]">
              Cada tipologia exige uma leitura distinta de fluxo, acústica, iluminação e
              materialidade. Selecione uma vertente para filtrar os projetos.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DISCIPLINES.map((item, idx) => (
              <motion.button
                key={item.category}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('projetos', item.category)}
                className="focus-ring group relative h-[420px] overflow-hidden rounded-2xl text-left cursor-pointer border border-[#6B1D2F]/18"
              >
                <img
                  src={item.image}
                  alt={`Projetos ${item.title} Stefanelli`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover arch-image-zoom"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C10]/92 via-[#160C10]/30 to-transparent" />

                <div className="absolute inset-x-4 bottom-4">
                  <GlassPanel variant="dark" className="p-5">
                    <div className="flex items-center justify-between text-xs text-[#DFBE7D]">
                      <span className="font-numeric font-medium">{item.index}. Vertente</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h3 className="mt-2 font-editorial text-3xl font-medium text-[#F8F5F1]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#D8CBD0]">
                      {item.description}
                    </p>
                  </GlassPanel>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORKS BENTO — Obsidian Wine architectural gallery */}
      <section className="bg-[#160C10] py-20 sm:py-28 text-[#F8F5F1] architectural-grid-dark">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#DFBE7D]">
                Obras Selecionadas
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-[#F8F5F1]">
                Portfólio Curado
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projetos')}
              className="focus-ring-dark inline-flex items-center gap-2 self-start rounded-xl border border-[#DFBE7D]/30 bg-[#221218] px-5 py-3 text-xs font-semibold text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver todos os 9 projetos
              <ArrowRight className="h-3.5 w-3.5 text-[#DFBE7D]" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {featuredProjects.map((project, index) => {
              const spanClass =
                index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <div key={project.id} className={spanClass}>
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    variant="dark"
                    featuredLayout={index === 0 || index === 3}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ATELIER & LEADERSHIP SPLIT */}
      <section className="bg-[#F8F5F1] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[#6B1D2F]/18 min-h-[380px]">
              <img
                src={ATELIER_IMAGE}
                alt="Mesa de trabalho do estúdio Stefanelli com amostras de travertino, latão e plantas baixas"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4">
                <GlassPanel variant="light" className="p-4">
                  <div className="flex items-center justify-between text-xs text-[#473239]">
                    <span className="font-semibold text-[#6B1D2F]">Atelier Sorocaba</span>
                    <span className="font-numeric font-medium text-[#7A5518]">Jardim Emília</span>
                  </div>
                  <p className="mt-1 text-xs text-[#473239]">
                    Curadoria tátil de pedras naturais, lâminas de madeira e tecidos nobres.
                  </p>
                </GlassPanel>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
                  O Escritório
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-[#1D1216]">
                  Sensibilidade autoral aliada ao rigor da engenharia.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-[#473239]">
                  À frente do escritório Stefanelli — Arquitetura &amp; Interiores,{' '}
                  <strong className="font-semibold text-[#1D1216]">Francine Stefanelli</strong>{' '}
                  soma mais de 20 anos de trajetória como designer de interiores e gestora de obras
                  completas, em parceria societária com a arquiteta{' '}
                  <strong className="font-semibold text-[#1D1216]">Larissa Andrade</strong>,
                  pós-graduanda em Engenharia Civil pela Facens.
                </p>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5F4850]">
                  Nossa missão é traduzir a personalidade de quem habita ou trabalha no espaço,
                  combinando estética, ergonomia e acabamentos que evocam bem-estar real.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <GlassPanel className="p-5">
                  <Compass className="h-5 w-5 text-[#6B1D2F]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#1D1216]">
                    Identidade Sob Medida
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#473239]">
                    Nenhuma fórmula pronta: cada traço parte da escuta genuína das necessidades e
                    referências do cliente.
                  </p>
                </GlassPanel>

                <GlassPanel className="p-5">
                  <Layers className="h-5 w-5 text-[#7A5518]" />
                  <h3 className="mt-3 text-sm font-semibold text-[#1D1216]">
                    Do Conceito à Entrega
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#473239]">
                    Compatibilização técnica, caderno executivo detalhado e acompanhamento de obra
                    até a ambientação final.
                  </p>
                </GlassPanel>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('quem-somos')}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl bg-[#6B1D2F] px-6 py-3.5 text-xs font-semibold text-[#F8F5F1] hover:bg-[#4F1321] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ler nossa história completa
                  <ArrowRight className="h-3.5 w-3.5 text-[#DFBE7D]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INTERACTIVE METHODOLOGY — Champagne Linen section with Vinho active state */}
      <section className="border-t border-[#6B1D2F]/14 bg-[#EFE9E1] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
              Método Stefanelli
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#1D1216]">
              Quatro etapas transparentes da primeira conversa às chaves na mão.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Stage Selector Buttons */}
            <div className="flex flex-col gap-2.5 lg:col-span-5">
              {PROCESS_STAGES.map((stage, index) => {
                const isActive = index === activeStageIndex;
                return (
                  <button
                    key={stage.number}
                    type="button"
                    onClick={() => setActiveStageIndex(index)}
                    className={`${isActive ? 'focus-ring-dark' : 'focus-ring'} flex items-center justify-between rounded-2xl px-5 py-4 text-left transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'bg-[#6B1D2F] text-[#F8F5F1] border-[#6B1D2F] shadow-lg'
                        : 'bg-white/80 text-[#1D1216] border-[#6B1D2F]/14 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span
                        className={`font-numeric text-sm font-semibold shrink-0 ${
                          isActive ? 'text-[#DFBE7D]' : 'text-[#6B1D2F]'
                        }`}
                      >
                        {stage.number}.
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{stage.title}</p>
                        <p
                          className={`text-xs truncate ${
                            isActive ? 'text-[#E6DCE0]' : 'text-[#5F4850]'
                          }`}
                        >
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'translate-x-0.5 text-[#DFBE7D]' : 'text-[#6B1D2F]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Stage Glassmorphic Detail Card */}
            <div className="lg:col-span-7">
              <GlassPanel className="flex h-full flex-col justify-between p-7 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-center justify-between text-xs text-[#6B1D2F]">
                      <span className="font-numeric font-semibold">
                        Etapa {activeStage.number} de 04
                      </span>
                      <span className="font-medium text-[#7A5518]">{activeStage.subtitle}</span>
                    </div>

                    <h3 className="mt-4 font-editorial text-3xl sm:text-4xl font-medium text-[#1D1216]">
                      {activeStage.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#473239]">
                      {activeStage.description}
                    </p>

                    <div className="mt-8 border-t border-[#6B1D2F]/14 pt-6">
                      <p className="text-xs font-semibold text-[#6B1D2F]">Entregáveis desta fase</p>
                      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#1D1216]">
                        {activeStage.deliverables.map((deliverable) => (
                          <span key={deliverable} className="inline-flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#7A5518]" />
                            {deliverable}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING INVITATION CTA — Signature Vinho Profundo card with Dourado CTA */}
      <section className="bg-[#F8F5F1] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#5B1728] via-[#46101E] to-[#220B12] p-8 sm:p-12 lg:p-16 text-[#F8F5F1] border border-[#DFBE7D]/25 architectural-grid-dark">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-[#DFBE7D]">
                  Novo Projeto
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-tight">
                  Vamos dar forma ao seu próximo endereço em Sorocaba?
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E6DCE0]">
                  Agende uma conversa inicial no escritório da Av. Washington Luiz ou envie as
                  informações preliminares do seu imóvel ou empresa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contato')}
                className="focus-ring-dark inline-flex items-center gap-2.5 rounded-xl bg-[#DFBE7D] px-7 py-4 text-sm font-semibold text-[#160C10] hover:bg-[#EBD099] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Agendar Conversa Inicial
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
