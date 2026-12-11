import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface ProjectModalProps {
  project: ProjectItem | null;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onRequestConsultation: (category: ProjectCategory) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  projects,
  onClose,
  onSelectProject,
  onRequestConsultation,
}) => {
  const [viewMode, setViewMode] = useState<'photo' | 'plate'>('photo');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
    setViewMode(project?.image ? 'photo' : 'plate');
  }, [project]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const idx = projects.findIndex((item) => item.id === project.id);
        const next = projects[(idx + 1) % projects.length];
        if (next) onSelectProject(next);
      } else if (event.key === 'ArrowLeft') {
        const idx = projects.findIndex((item) => item.id === project.id);
        const prev = projects[(idx - 1 + projects.length) % projects.length];
        if (prev) onSelectProject(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasPhoto = Boolean(project.image) && !imageError;

  return (
    <AnimatePresence>
      <motion.div
        key="project-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F0D12]/80 backdrop-blur-md p-4 sm:p-6 lg:p-10"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.985 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#F6F4F0] text-[#1C1917] shadow-2xl border border-white/25 lg:grid lg:grid-cols-12"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="focus-ring absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-xl glass-surface-dark text-[#F6F4F0] hover:bg-[#1C1917] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Media Column */}
          <div className="relative flex flex-col justify-between bg-[#141216] lg:col-span-7 min-h-[280px] sm:min-h-[380px] lg:min-h-[560px]">
            <div className="relative flex-1 overflow-hidden">
              {hasPhoto && viewMode === 'photo' ? (
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ArchitecturalPlate project={project} />
              )}
            </div>

            {/* Bottom bar inside media viewport */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#141216]/90 px-5 py-3.5 text-xs text-[#E6DFD3]">
              {hasPhoto ? (
                <div className="flex items-center gap-1 rounded-lg bg-white/8 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'photo'
                        ? 'bg-[#C79E73] text-[#141216] font-semibold'
                        : 'text-[#C6BEB4] hover:text-white'
                    }`}
                  >
                    Fotografia
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('plate')}
                    className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      viewMode === 'plate'
                        ? 'bg-[#C79E73] text-[#141216] font-semibold'
                        : 'text-[#C6BEB4] hover:text-white'
                    }`}
                  >
                    Prancha Técnica
                  </button>
                </div>
              ) : (
                <span className="text-[#C79E73] font-numeric">
                  Prancha Técnica · {project.code}
                </span>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => prevProject && onSelectProject(prevProject)}
                  className="focus-ring flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#E6DFD3] hover:border-[#C79E73] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  className="focus-ring flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#E6DFD3] hover:border-[#C79E73] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Próximo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E655C]">
                <span className="font-semibold text-[#A36930]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-numeric">{project.areaSqm} m²</span>
                <span aria-hidden="true">·</span>
                <span className="font-numeric">{project.year}</span>
              </div>

              <h2
                id="modal-project-title"
                className="mt-3 font-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#1C1917]"
              >
                {project.title}
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#463E34]">
                {project.summary}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#6E655C]">{project.concept}</p>

              {/* Material Palette */}
              <div className="mt-6 border-t border-[#5F5440]/12 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#5F5440]">
                  Materialidade e Acabamentos
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {project.materials.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex items-center gap-3 rounded-xl bg-white/80 px-3.5 py-2.5 border border-[#5F5440]/10"
                    >
                      <span
                        className="h-7 w-7 rounded-lg border border-black/10 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1C1917] truncate">
                          {swatch.name}
                        </p>
                        <p className="text-[11px] text-[#6E655C] truncate">{swatch.finish}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Scope */}
              <div className="mt-6 border-t border-[#5F5440]/12 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#5F5440]">
                  Escopo Entregue
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#3C342B]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#A36930] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#5F5440]/12 pt-5">
              <button
                type="button"
                onClick={() => {
                  const category = project.category;
                  onClose();
                  onRequestConsultation(category);
                }}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-5 py-3 text-xs font-semibold text-[#F6F4F0] hover:bg-[#A36930] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Solicitar projeto similar
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <span className="text-xs font-numeric text-[#6E655C]">
                {currentIndex + 1} / {projects.length}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
