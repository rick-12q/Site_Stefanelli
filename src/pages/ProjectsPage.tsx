import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { ProjectFilter, ProjectItem } from '../types/portfolio';
import { GlassPanel } from '../components/ui/GlassPanel';
import { ProjectCard } from '../components/ui/ProjectCard';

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
    <div className="min-h-screen bg-[#F8F5F1] pt-28 pb-24 architectural-grid-bg">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-8 lg:px-10">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-[#6B1D2F]/14 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
              Portfólio Completo · Sorocaba &amp; Região
            </p>
            <h1 className="mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight text-[#1D1216]">
              Projetos que equilibram técnica e sensibilidade.
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#473239]">
              Explore nossos trabalhos residenciais, comerciais e corporativos. Clique em qualquer
              obra para abrir a ficha completa, materialidade e prancha técnica.
            </p>
          </div>

          <GlassPanel className="px-6 py-4 flex items-center gap-6 shrink-0 self-start lg:self-auto">
            <div>
              <p className="text-xs text-[#5F4850]">Projetos listados</p>
              <p className="font-numeric text-2xl font-semibold text-[#6B1D2F]">
                {filteredProjects.length}
              </p>
            </div>
            <div className="h-8 w-px bg-[#6B1D2F]/18" aria-hidden="true" />
            <div>
              <p className="text-xs text-[#5F4850]">Área acumulada</p>
              <p className="font-numeric text-2xl font-semibold text-[#1D1216]">
                {totalArea.toLocaleString('pt-BR')} m²
              </p>
            </div>
          </GlassPanel>
        </motion.div>

        {/* Interactive Filter & View Toolbar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Category Segmented Controls */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-xl bg-[#EAE2D8] p-1 border border-[#6B1D2F]/14"
            role="tablist"
            aria-label="Filtrar projetos por tipologia"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(filter)}
                  className={`${isSelected ? 'focus-ring-dark' : 'focus-ring'} relative rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected ? 'text-[#F8F5F1]' : 'text-[#473239] hover:text-[#6B1D2F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#6B1D2F]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          {/* Gallery vs Technical Index Toggle */}
          <div className="flex items-center gap-1 rounded-xl bg-[#EAE2D8] p-1 border border-[#6B1D2F]/14">
            <button
              type="button"
              onClick={() => setDisplayMode('gallery')}
              className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
              key={`gallery-${activeFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={onSelectProject}
                  variant="light"
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`index-${activeFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10"
            >
              <GlassPanel className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#6B1D2F]/14 text-xs font-semibold text-[#6B1D2F]">
                        <th className="py-4 px-5">Cód.</th>
                        <th className="py-4 px-5">Projeto</th>
                        <th className="py-4 px-5">Tipologia</th>
                        <th className="py-4 px-5">Localidade</th>
                        <th className="py-4 px-5 text-right">Área</th>
                        <th className="py-4 px-5 text-right">Ano</th>
                        <th className="py-4 px-5 text-right">Estudo</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#6B1D2F]/10 text-sm">
                      {filteredProjects.map((project) => (
                        <tr
                          key={project.id}
                          onClick={() => onSelectProject(project)}
                          className="group cursor-pointer hover:bg-white/80 transition-colors"
                        >
                          <td className="py-4 px-5 font-numeric text-xs text-[#7A5518] font-semibold">
                            {project.code}
                          </td>
                          <td className="py-4 px-5 font-editorial text-xl font-medium text-[#1D1216] group-hover:text-[#6B1D2F] transition-colors">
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
                              className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-[#6B1D2F] hover:underline cursor-pointer"
                            >
                              Abrir
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </GlassPanel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
