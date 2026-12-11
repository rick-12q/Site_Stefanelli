import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { STUDIO_MEDIA } from '../config/media';
import { ATELIER_IMAGE, HERO_IMAGE, PROCESS_STAGES, PROJECTS, STUDIO_INFO } from '../data/studioData';
import { PageRoute, ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectCard } from '../components/ui/ProjectCard';
import { CountUp, EASE_ARCH, FadeUp, LineReveal, MaskReveal } from '../components/ui/Motion';

interface HomePageProps {
  onNavigate: (page: PageRoute, category?: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const DISCIPLINES: {
  category: ProjectCategory;
  title: string;
  description: string;
  image: string;
}[] = [
  {
    category: 'Residencial',
    title: 'Residencial',
    description:
      'Casas contemporâneas, reformas autorais e interiores desenhados para a intimidade de cada família.',
    image: STUDIO_MEDIA.disciplines.Residencial,
  },
  {
    category: 'Comercial',
    title: 'Comercial',
    description:
      'Clínicas, lojas e espaços sensoriais que traduzem posicionamento de marca em experiência espacial.',
    image: STUDIO_MEDIA.disciplines.Comercial,
  },
  {
    category: 'Corporativo',
    title: 'Corporativo',
    description:
      'Escritórios executivos e ambientes de trabalho que equilibram acústica, ergonomia e autoridade.',
    image: STUDIO_MEDIA.disciplines.Corporativo,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectProject }) => {
  const heroRef = useRef<HTMLElement>(null);
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const heroContentY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const featuredProjects = PROJECTS.filter((project) => project.featured);
  const spotlight = PROJECTS[0];
  const activeStage = PROCESS_STAGES[activeStageIndex] ?? PROCESS_STAGES[0];
  const totalStages = String(PROCESS_STAGES.length).padStart(2, '0');

  const handleStageKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = PROCESS_STAGES.length - 1;
    let next: number | null = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;
    if (next === null) return;
    event.preventDefault();
    setActiveStageIndex(next);
    document.getElementById(`etapa-tab-${next}`)?.focus();
  };

  return (
    <div className="flex flex-col">
      {/* 1. HERO — the photograph is uncovered from a drawing frame, the line rises through it. */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] w-full overflow-hidden bg-[#160C10] flex items-end pb-10 pt-32 sm:pb-14"
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { clipPath: 'inset(14% 12% 14% 12%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 1.6, ease: EASE_ARCH }}
          aria-hidden="true"
        >
          <motion.div style={{ y: heroImageY }} className="absolute inset-0 will-change-transform">
            <motion.img
              src={HERO_IMAGE}
              alt=""
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              initial={reduce ? false : { scale: 1.18 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: 2.2, ease: EASE_ARCH }}
              className="h-[114%] w-full object-cover object-center"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C10] via-[#160C10]/45 to-[#160C10]/30" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2D0D17]/70 via-[#160C10]/10 to-transparent" />
        </motion.div>

        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-10"
        >
          <LineReveal
            className="font-editorial display-xl font-medium text-[#F8F5F1]"
            delay={0.45}
            stagger={0.11}
            lines={[
              <>
                Traduza sua <em className="font-normal italic text-[#EBD099]">essência</em>
              </>,
              'em cada espaço.',
            ]}
          />

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <FadeUp delay={0.85} className="lg:col-span-6">
              <p className="max-w-[48ch] text-[15px] sm:text-base leading-relaxed text-[#E6DCE0]">
                {STUDIO_INFO.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('projetos')}
                  className="focus-ring-dark ui-press inline-flex items-center gap-2.5 rounded-lg bg-[#DFBE7D] px-6 py-3.5 text-sm font-semibold text-[#160C10] hover:bg-[#EBD099] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explorar Projetos
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('quem-somos')}
                  className="focus-ring-dark ui-press inline-flex items-center gap-2 rounded-lg border border-[#F8F5F1]/30 px-5 py-3.5 text-sm font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#EBD099] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Conhecer o Escritório
                </button>
              </div>
            </FadeUp>

            {spotlight && (
              <FadeUp delay={1.05} className="hidden lg:block lg:col-span-4 lg:col-start-9">
                <button
                  type="button"
                  onClick={() => onSelectProject(spotlight)}
                  className="focus-ring-dark group block w-full border-t border-[#DFBE7D]/35 pt-5 text-left cursor-pointer"
                >
                  <span className="flex items-center justify-between text-xs text-[#DFBE7D]">
                    <span>Em destaque</span>
                    <span className="font-numeric">
                      {spotlight.code} / {String(PROJECTS.length).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="mt-2 block font-editorial text-[28px] font-medium leading-tight text-[#F8F5F1]">
                    {spotlight.title}
                  </span>
                  <span className="mt-1.5 block text-xs leading-relaxed text-[#D8CBD0]">
                    Concreto aparente, travertino levigado e pé-direito duplo integrados ao jardim.
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE7D]">
                    <span className="link-rule pb-0.5">Ver ficha do projeto</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </FadeUp>
            )}
          </div>

          <FadeUp
            delay={1.25}
            className="mt-12 flex items-center justify-between border-t border-[#F8F5F1]/12 pt-5 text-[11px] tracking-[0.08em] text-[#D8CBD0]"
          >
            <span>Arquitetura &amp; Design de Interiores · Sorocaba, SP</span>
            <span className="hidden sm:flex items-center gap-3" aria-hidden="true">
              Role para explorar
              <span className="relative block h-8 w-px overflow-hidden bg-[#F8F5F1]/15">
                <span className="scroll-cue-line absolute inset-0 bg-[#DFBE7D]" />
              </span>
            </span>
          </FadeUp>
        </motion.div>
      </section>

      {/* 2. STUDIO FIGURES — set as an editorial ledger, not dashboard tiles. */}
      <section className="border-b border-[#6B1D2F]/12 bg-[#EFE9E1]">
        <dl className="mx-auto grid max-w-[1280px] grid-cols-2 px-6 sm:px-8 lg:grid-cols-4 lg:px-10">
          {STUDIO_INFO.metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`flex flex-col-reverse gap-2 py-9 sm:py-11 ${
                index % 2 === 1 ? 'pl-6 border-l border-[#6B1D2F]/12' : 'pr-6'
              } ${index > 1 ? 'border-t border-[#6B1D2F]/12 lg:border-t-0' : ''} ${
                index >= 1 ? 'lg:pl-8 lg:border-l lg:border-[#6B1D2F]/12' : 'lg:pr-8'
              }`}
            >
              <dt className="max-w-[22ch] text-xs sm:text-[13px] leading-snug text-[#473239]">
                {metric.label}
              </dt>
              <dd className="font-editorial text-5xl sm:text-6xl font-medium leading-none tracking-[-0.02em] text-[#6B1D2F]">
                <CountUp value={metric.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. DISCIPLINES */}
      <section className="py-24 sm:py-32 bg-[#F8F5F1]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <h2 className="md:col-span-7 font-editorial display-lg font-medium text-[#1D1216]">
              Arquitetura que conecta forma, técnica e bem-estar.
            </h2>
            <p className="md:col-span-4 md:col-start-9 max-w-[42ch] text-sm leading-relaxed text-[#473239]">
              Cada tipologia exige uma leitura distinta de fluxo, acústica, iluminação e
              materialidade. Selecione uma vertente para filtrar os projetos.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DISCIPLINES.map((item, idx) => (
              <button
                key={item.category}
                type="button"
                onClick={() => onNavigate('projetos', item.category)}
                className="focus-ring group relative text-left cursor-pointer"
              >
                <MaskReveal
                  delay={idx * 0.12}
                  className="relative h-[440px] sm:h-[500px] overflow-hidden rounded-md"
                >
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover arch-image-zoom"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C10]/90 via-[#160C10]/25 to-transparent transition-opacity duration-500 group-hover:opacity-100 opacity-90" />

                  <div className="absolute inset-x-6 bottom-6">
                    <div className="flex items-end justify-between gap-4">
                      <h3 className="font-editorial text-4xl sm:text-[44px] font-medium leading-none text-[#F8F5F1]">
                        {item.title}
                      </h3>
                      <span className="mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DFBE7D]/40 text-[#DFBE7D] transition-colors duration-300 group-hover:bg-[#DFBE7D] group-hover:text-[#160C10]">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="hover-reveal mt-4 max-w-[36ch] text-[13px] leading-relaxed text-[#E6DCE0]">
                      {item.description}
                    </p>
                  </div>
                </MaskReveal>
                <span className="sr-only">Ver projetos {item.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORKS */}
      <section className="bg-[#160C10] py-24 sm:py-32 text-[#F8F5F1]">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-editorial display-lg font-medium text-[#F8F5F1]">
              Portfólio <em className="font-normal italic text-[#EBD099]">curado</em>
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('projetos')}
              className="focus-ring-dark ui-press inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-[#DFBE7D]/30 px-5 py-3 text-xs font-semibold text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#EBD099] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ver todos os {PROJECTS.length} projetos
              <ArrowRight className="h-3.5 w-3.5 text-[#DFBE7D]" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-12">
            {featuredProjects.map((project, index) => {
              const wide = index % 4 === 0 || index % 4 === 3;
              return (
                <div key={project.id} className={wide ? 'lg:col-span-7' : 'lg:col-span-5'}>
                  <ProjectCard
                    project={project}
                    onSelect={onSelectProject}
                    variant="dark"
                    featuredLayout={wide}
                    // 7/12 at 16:10 and 5/12 at 9:8 share a height (gaps included), so rows align.
                    aspectClass={wide ? 'aspect-[16/10]' : 'aspect-[16/10] lg:aspect-[9/8]'}
                    revealDelay={index % 2 === 1 ? 0.12 : 0}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ATELIER & LEADERSHIP */}
      <section className="bg-[#F8F5F1] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-5">
              <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-md">
                <img
                  src={ATELIER_IMAGE}
                  alt="Mesa de trabalho do estúdio Stefanelli com amostras de travertino, latão e plantas baixas"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </MaskReveal>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-[#6B1D2F]/14 pt-3 text-xs text-[#473239]">
                <span>
                  <span className="font-semibold text-[#6B1D2F]">Atelier Sorocaba</span> — curadoria
                  tátil de pedras naturais, lâminas de madeira e tecidos nobres.
                </span>
                <span className="shrink-0 font-medium text-[#7A5518]">Jardim Emília</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-7 lg:pt-6">
              <h2 className="font-editorial display-lg font-medium text-[#1D1216]">
                Sensibilidade autoral aliada ao rigor da engenharia.
              </h2>
              <p className="mt-8 max-w-[62ch] text-base sm:text-[17px] leading-relaxed text-[#473239]">
                À frente do escritório Stefanelli — Arquitetura &amp; Interiores,{' '}
                <strong className="font-semibold text-[#1D1216]">Francine Stefanelli</strong> soma
                mais de 20 anos de trajetória como designer de interiores e gestora de obras
                completas, em parceria societária com a arquiteta{' '}
                <strong className="font-semibold text-[#1D1216]">Larissa Andrade</strong>,
                pós-graduanda em Engenharia Civil pela Facens.
              </p>
              <p className="mt-4 max-w-[62ch] text-sm sm:text-base leading-relaxed text-[#5F4850]">
                Nossa missão é traduzir a personalidade de quem habita ou trabalha no espaço,
                combinando estética, ergonomia e acabamentos que evocam bem-estar real.
              </p>

              <dl className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="border-t border-[#1D1216] pt-4">
                  <dt className="font-editorial text-2xl font-medium text-[#1D1216]">
                    Identidade sob medida
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#473239]">
                    Nenhuma fórmula pronta: cada traço parte da escuta genuína das necessidades e
                    referências do cliente.
                  </dd>
                </div>
                <div className="border-t border-[#1D1216] pt-4">
                  <dt className="font-editorial text-2xl font-medium text-[#1D1216]">
                    Do conceito à entrega
                  </dt>
                  <dd className="mt-2 text-sm leading-relaxed text-[#473239]">
                    Compatibilização técnica, caderno executivo detalhado e acompanhamento de obra
                    até a ambientação final.
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onNavigate('quem-somos')}
                className="focus-ring ui-press mt-12 inline-flex items-center gap-2 rounded-lg bg-[#6B1D2F] px-6 py-3.5 text-sm font-semibold text-[#F8F5F1] hover:bg-[#4F1321] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Ler nossa história completa
                <ArrowRight className="h-4 w-4 text-[#DFBE7D]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. METHOD — a real tab set; the progress rule carries the sequence. */}
      <section className="border-t border-[#6B1D2F]/12 bg-[#EFE9E1] py-24 sm:py-32">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <h2 className="max-w-[26ch] font-editorial display-md font-medium text-[#1D1216]">
            Método Stefanelli: quatro etapas transparentes da primeira conversa às chaves na mão.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div
              className="flex flex-col lg:col-span-5"
              role="tablist"
              aria-label="Etapas do método"
              aria-orientation="vertical"
            >
              {PROCESS_STAGES.map((stage, index) => {
                const isActive = index === activeStageIndex;
                return (
                  <button
                    key={stage.number}
                    id={`etapa-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="etapa-painel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveStageIndex(index)}
                    onKeyDown={(event) => handleStageKeyDown(event, index)}
                    className="focus-ring group relative flex items-center gap-5 border-b border-[#6B1D2F]/14 py-5 text-left cursor-pointer first:border-t"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stage-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 38 }}
                        className="absolute inset-x-0 inset-y-[-1px] -mx-4 rounded-md bg-[#6B1D2F]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`relative font-numeric text-sm font-semibold shrink-0 transition-colors ${
                        isActive ? 'text-[#DFBE7D]' : 'text-[#7A5518]'
                      }`}
                    >
                      {stage.number}
                    </span>
                    <span className="relative min-w-0 flex-1">
                      <span
                        className={`block font-editorial text-2xl font-medium leading-tight transition-colors ${
                          isActive ? 'text-[#F8F5F1]' : 'text-[#1D1216] group-hover:text-[#6B1D2F]'
                        }`}
                      >
                        {stage.title}
                      </span>
                      <span
                        className={`mt-0.5 block text-xs truncate transition-colors ${
                          isActive ? 'text-[#E6DCE0]' : 'text-[#5F4850]'
                        }`}
                      >
                        {stage.subtitle}
                      </span>
                    </span>
                    <ArrowRight
                      className={`relative h-4 w-4 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'translate-x-0 text-[#DFBE7D] opacity-100'
                          : '-translate-x-1 text-[#6B1D2F] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div
              id="etapa-painel"
              role="tabpanel"
              aria-labelledby={`etapa-tab-${activeStageIndex}`}
              className="relative lg:col-span-7 overflow-hidden rounded-md surface-paper p-7 sm:p-10"
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-[#6B1D2F]/10" aria-hidden="true">
                <motion.div
                  className="h-full origin-left bg-[#6B1D2F]"
                  animate={{ scaleX: (activeStageIndex + 1) / PROCESS_STAGES.length }}
                  transition={{ duration: 0.7, ease: EASE_ARCH }}
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStage.number}
                  initial={{ opacity: 0, y: 12, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.14 } }}
                  transition={{ duration: 0.4, ease: EASE_ARCH }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-numeric font-semibold text-[#6B1D2F]">
                      Etapa {activeStage.number} de {totalStages}
                    </span>
                    <span className="font-medium text-[#7A5518]">{activeStage.subtitle}</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-4xl sm:text-5xl font-medium leading-[1.02] text-[#1D1216]">
                    {activeStage.title}
                  </h3>

                  <p className="mt-5 max-w-[58ch] text-sm sm:text-base leading-relaxed text-[#473239]">
                    {activeStage.description}
                  </p>

                  <div className="mt-10 border-t border-[#6B1D2F]/14 pt-6">
                    <p className="text-xs font-semibold text-[#6B1D2F]">Entregáveis desta fase</p>
                    <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#1D1216] sm:grid-cols-2">
                      {activeStage.deliverables.map((deliverable, i) => (
                        <motion.li
                          key={deliverable}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.35, delay: 0.12 + i * 0.05, ease: EASE_ARCH }}
                          className="flex items-center gap-2.5"
                        >
                          <span className="h-px w-3 bg-[#7A5518]" aria-hidden="true" />
                          {deliverable}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING INVITATION */}
      <section className="bg-[#F8F5F1] py-24 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-md bg-[#4A1220] p-8 sm:p-14 lg:p-20 text-[#F8F5F1]">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,#6B1D2F_0%,transparent_60%),radial-gradient(90%_80%_at_0%_100%,#220B12_0%,transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <h2 className="max-w-[17ch] font-editorial display-lg font-medium">
                  Vamos dar forma ao seu próximo endereço em{' '}
                  <em className="font-normal italic text-[#EBD099]">Sorocaba?</em>
                </h2>
                <p className="mt-6 max-w-[48ch] text-sm sm:text-base leading-relaxed text-[#E6DCE0]">
                  Agende uma conversa inicial no escritório da Av. Washington Luiz ou envie as
                  informações preliminares do seu imóvel ou empresa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('contato')}
                className="focus-ring-dark ui-press inline-flex items-center gap-2.5 rounded-lg bg-[#DFBE7D] px-7 py-4 text-sm font-semibold text-[#160C10] hover:bg-[#EBD099] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.6)] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Agendar Conversa Inicial
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
