import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { ProjectFilter, ProjectItem } from '../types/portfolio';
import { ProjectCard } from '../components/ui/ProjectCard';
import { EASE_ARCH } from '../components/ui/Motion';

interface ProjectsPageProps {
  activeFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: ProjectFilter[] = ['Todos', 'Residencial', 'Comercial', 'Corporativo'];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  activeFilter,
  onFilterChange,
  onSelectProject,
}) => {
  const [displayMode, setDisplayMode] = useState<'gallery' | 'index'>('gallery');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Todos') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const totalArea = useMemo(
    () => filteredProjects.reduce((acc, item) => acc + item.areaSqm, 0),
    [filteredProjects],
  );

  return (
    <div className="min-h-screen bg-[#F8F5F1] pt-32 sm:pt-40 pb-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_ARCH }}
          className="flex flex-col justify-between gap-10 border-b border-[#6B1D2F]/14 pb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <h1 className="font-editorial display-xl font-medium text-[#1D1216]">
              Projetos que equilibram técnica e{' '}
              <em className="font-normal italic text-[#6B1D2F]">sensibilidade.</em>
            </h1>
            <p className="mt-6 max-w-[58ch] text-sm sm:text-base leading-relaxed text-[#473239]">
              Explore nossos trabalhos residenciais, comerciais e corporativos. Clique em qualquer
              obra para abrir a ficha completa, materialidade e prancha técnica.
            </p>
          </div>

          <dl className="flex items-end gap-8 shrink-0 self-start lg:self-auto" aria-live="polite">
            <div>
              <dt className="text-xs text-[#5F4850]">Projetos listados</dt>
              <dd className="mt-1 font-editorial text-5xl font-medium leading-none text-[#6B1D2F] tabular-nums">
                {String(filteredProjects.length).padStart(2, '0')}
              </dd>
            </div>
            <div className="h-12 w-px bg-[#6B1D2F]/18" aria-hidden="true" />
            <div>
              <dt className="text-xs text-[#5F4850]">Área acumulada</dt>
              <dd className="mt-1 font-editorial text-5xl font-medium leading-none text-[#1D1216] tabular-nums">
                {totalArea.toLocaleString('pt-BR')}
                <span className="ml-1 font-numeric text-sm text-[#5F4850]">m²</span>
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Interactive Filter & View Toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Category Segmented Controls */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EAE2D8] p-1 border border-[#6B1D2F]/12"
            role="group"
            aria-label="Filtrar projetos por tipologia"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onFilterChange(filter)}
                  className={`${isSelected ? 'focus-ring-dark' : 'focus-ring'} relative rounded-md px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected ? 'text-[#F8F5F1]' : 'text-[#473239] hover:text-[#6B1D2F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-md bg-[#6B1D2F]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          {/* Gallery vs Technical Index Toggle */}
          <div className="flex items-center gap-1 rounded-lg bg-[#EAE2D8] p-1 border border-[#6B1D2F]/12" role="group" aria-label="Modo de exibição">
            <button
              type="button"
              onClick={() => setDisplayMode('gallery')}
              aria-pressed={displayMode === 'gallery'}
              className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                displayMode === 'gallery'
                  ? 'bg-white text-[#6B1D2F] shadow-sm'
                  : 'text-[#473239] hover:text-[#1D1216]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Galeria
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('index')}
              aria-pressed={displayMode === 'index'}
              className={`focus-ring inline-flex items-center gap-1.5 rounded-md px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                displayMode === 'index'
                  ? 'bg-white text-[#6B1D2F] shadow-sm'
                  : 'text-[#473239] hover:text-[#1D1216]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              Índice Técnico
            </button>
          </div>
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          {displayMode === 'gallery' ? (
            <motion.div
              key="gallery"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.3, ease: EASE_ARCH }}
              className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.55, ease: EASE_ARCH }}
                  >
                    <ProjectCard
                      project={project}
                      onSelect={onSelectProject}
                      variant="light"
                      revealDelay={(index % 3) * 0.08}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="index"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              <div className="overflow-hidden rounded-md surface-paper">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left border-collapse">
                    <caption className="sr-only">Índice técnico dos projetos</caption>
                    <thead>
                      <tr className="border-b border-[#6B1D2F]/14 text-xs font-semibold text-[#6B1D2F]">
                        <th scope="col" className="py-4 px-5">Cód.</th>
                        <th scope="col" className="py-4 px-5">Projeto</th>
                        <th scope="col" className="py-4 px-5">Tipologia</th>
                        <th scope="col" className="py-4 px-5">Localidade</th>
                        <th scope="col" className="py-4 px-5 text-right">Área</th>
                        <th scope="col" className="py-4 px-5 text-right">Ano</th>
                        <th scope="col" className="py-4 px-5 text-right">Estudo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#6B1D2F]/10 text-sm">
                      {filteredProjects.map((project) => (
                        <tr
                          key={project.id}
                          onClick={() => onSelectProject(project)}
                          className="group cursor-pointer hover:bg-[#F8F5F1] transition-colors duration-200"
                        >
                          <td className="py-4 px-5 font-numeric text-xs text-[#7A5518] font-semibold">
                            {project.code}
                          </td>
                          <td className="py-5 px-5 font-editorial text-2xl font-medium text-[#1D1216] group-hover:text-[#6B1D2F] transition-colors">
                            {project.title}
                          </td>
                          <td className="py-4 px-5 text-xs text-[#473239]">{project.category}</td>
                          <td className="py-4 px-5 text-xs text-[#5F4850]">{project.location}</td>
                          <td className="py-4 px-5 text-right font-numeric text-xs text-[#1D1216]">
                            {project.areaSqm} m²
                          </td>
                          <td className="py-4 px-5 text-right font-numeric text-xs text-[#5F4850]">
                            {project.year}
                          </td>
                          <td className="py-4 px-5 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectProject(project);
                              }}
                              aria-label={`Abrir projeto ${project.title}`}
                              className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-[#6B1D2F] cursor-pointer"
                            >
                              <span className="link-rule pb-0.5">Abrir</span>
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
