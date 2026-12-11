import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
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
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const galleryPhotos = useMemo(() => {
    if (!project) return [];
    const list = [
      ...(project.gallery ?? []),
      ...(project.image && !(project.gallery ?? []).includes(project.image) ? [project.image] : []),
    ].filter((url) => Boolean(url) && !failedUrls[url]);
    return list;
  }, [project, failedUrls]);

  useEffect(() => {
    setActivePhotoIndex(0);
    setViewMode(project?.image || (project?.gallery && project.gallery.length > 0) ? 'photo' : 'plate');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = projects.findIndex((item) => item.id === project.id);
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasPhoto = galleryPhotos.length > 0;
  const activePhotoUrl = galleryPhotos[activePhotoIndex] ?? galleryPhotos[0];

  return (
    <AnimatePresence>
      <motion.div
        key="project-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#12090D]/85 backdrop-blur-md p-3 sm:p-6 lg:p-8 flex items-start lg:items-center justify-center"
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
          className="relative my-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-[#F8F5F1] text-[#1D1216] shadow-2xl border border-[#DFBE7D]/30 lg:grid lg:grid-cols-12 lg:h-[min(86vh,720px)]"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Close Button (44px target for WCAG 2.2) */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="focus-ring-dark absolute right-3.5 top-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-xl glass-surface-dark text-[#F8F5F1] hover:bg-[#6B1D2F] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Media Column */}
          <div className="relative flex flex-col min-h-0 bg-[#160C10] lg:col-span-7">
            <div className="relative flex-1 min-h-0 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto w-full overflow-hidden flex items-center justify-center bg-[#160C10]">
              {hasPhoto && viewMode === 'photo' && activePhotoUrl ? (
                <>
                  <img
                    src={activePhotoUrl}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedUrls((prev) => ({ ...prev, [activePhotoUrl]: true }))
                    }
                    className="h-full w-full object-cover object-center"
                  />

                  {galleryPhotos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex(
                            (prev) => (prev - 1 + galleryPhotos.length) % galleryPhotos.length,
                          )
                        }
                        aria-label="Foto anterior"
                        className="focus-ring-dark absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl glass-surface-dark text-[#F8F5F1] hover:border-[#DFBE7D] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((prev) => (prev + 1) % galleryPhotos.length)
                        }
                        aria-label="Próxima foto"
                        className="focus-ring-dark absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl glass-surface-dark text-[#F8F5F1] hover:border-[#DFBE7D] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <ArchitecturalPlate project={project} />
              )}
            </div>

            {/* Bottom controls inside media viewport */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFBE7D]/18 bg-[#160C10] px-4 sm:px-5 py-3 text-xs text-[#F8F5F1]">
              {hasPhoto ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 rounded-lg bg-white/10 p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('photo')}
                      className={`focus-ring-dark px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'photo'
                          ? 'bg-[#DFBE7D] text-[#160C10] font-semibold'
                          : 'text-[#D8CBD0] hover:text-white'
                      }`}
                    >
                      Fotografia
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('plate')}
                      className={`focus-ring-dark px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'plate'
                          ? 'bg-[#DFBE7D] text-[#160C10] font-semibold'
                          : 'text-[#D8CBD0] hover:text-white'
                      }`}
                    >
                      Prancha Técnica
                    </button>
                  </div>

                  {viewMode === 'photo' && galleryPhotos.length > 1 && (
                    <span className="font-numeric text-[11px] text-[#D8CBD0] pl-1">
                      Foto {activePhotoIndex + 1}/{galleryPhotos.length}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-[#DFBE7D] font-numeric font-medium">
                  Prancha Técnica · {project.code}
                </span>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => prevProject && onSelectProject(prevProject)}
                  className="focus-ring-dark flex items-center gap-1.5 rounded-lg border border-[#DFBE7D]/28 px-3 py-2 text-xs text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  className="focus-ring-dark flex items-center gap-1.5 rounded-lg border border-[#DFBE7D]/28 px-3 py-2 text-xs text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Próximo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className="flex flex-col justify-between min-h-0 lg:overflow-y-auto p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 pr-12 text-xs text-[#5F4850]">
                <span className="font-semibold text-[#6B1D2F]">{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
                <span aria-hidden="true">·</span>
                <span className="font-numeric">{project.areaSqm} m²</span>
                <span aria-hidden="true">·</span>
                <span className="font-numeric">{project.year}</span>
              </div>

              <h2
                id="modal-project-title"
                className="mt-3 font-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#1D1216]"
              >
                {project.title}
              </h2>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#473239]">
                {project.summary}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#5F4850]">{project.concept}</p>

              {/* Material Palette */}
              <div className="mt-6 border-t border-[#6B1D2F]/14 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
                  Materialidade e Acabamentos
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {project.materials.map((swatch) => (
                    <div
                      key={swatch.name}
                      className="flex items-center gap-3 rounded-xl bg-white/90 px-3.5 py-2.5 border border-[#6B1D2F]/12"
                    >
                      <span
                        className="h-7 w-7 rounded-lg border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#1D1216] truncate">
                          {swatch.name}
                        </p>
                        <p className="text-[11px] text-[#5F4850] truncate">{swatch.finish}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Scope */}
              <div className="mt-6 border-t border-[#6B1D2F]/14 pt-5">
                <h3 className="text-xs font-semibold tracking-wide text-[#6B1D2F]">
                  Escopo Entregue
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-[#473239]"
                    >
                      <Check className="h-3.5 w-3.5 text-[#7A5518] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#6B1D2F]/14 pt-5">
              <button
                type="button"
                onClick={() => {
                  const category = project.category;
                  onClose();
                  onRequestConsultation(category);
                }}
                className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[#6B1D2F] px-5 py-3 text-xs font-semibold text-[#F8F5F1] hover:bg-[#4F1321] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Solicitar projeto similar
                <ArrowRight className="h-3.5 w-3.5 text-[#DFBE7D]" />
              </button>

              <span className="text-xs font-numeric text-[#5F4850]">
                {currentIndex + 1} / {projects.length}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
