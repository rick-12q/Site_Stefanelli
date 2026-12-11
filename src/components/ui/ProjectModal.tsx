import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import { EASE_ARCH } from './Motion';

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = Boolean(project);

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

  // Remember the trigger on open, restore focus to it on close.
  useEffect(() => {
    if (!isOpen) return;
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }));
    return () => {
      cancelAnimationFrame(raf);
      returnFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) document.body.style.paddingRight = `${scrollbarGap}px`;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => el.offsetParent !== null);
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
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
      document.body.style.paddingRight = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, projects, onClose, onSelectProject]);

  const currentIndex = project ? projects.findIndex((item) => item.id === project.id) : -1;
  const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const hasPhoto = galleryPhotos.length > 0;
  const activePhotoUrl = galleryPhotos[activePhotoIndex] ?? galleryPhotos[0];

  return (
    <AnimatePresence>
      {project && (
      <motion.div
        key="project-modal-backdrop"
        initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
        animate={{ opacity: 1, backdropFilter: 'blur(10px)' }}
        exit={{ opacity: 0, backdropFilter: 'blur(0px)', transition: { duration: 0.22 } }}
        transition={{ duration: 0.35, ease: EASE_ARCH }}
        className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-[#12090D]/85 p-3 sm:p-6 lg:p-8 flex items-start lg:items-center justify-center"
        onClick={onClose}
      >
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98, transition: { duration: 0.2, ease: [0.7, 0, 0.84, 0] } }}
          transition={{ duration: 0.55, ease: EASE_ARCH }}
          className="relative my-auto flex w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-[#F8F5F1] text-[#1D1216] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.7)] lg:grid lg:grid-cols-12 lg:h-[min(86vh,720px)]"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Close Button (44px target for WCAG 2.2) */}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes do projeto"
            className="focus-ring-dark ui-press absolute right-3.5 top-3.5 z-30 flex h-11 w-11 items-center justify-center rounded-lg glass-surface-dark text-[#F8F5F1] hover:bg-[#6B1D2F] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Media Column */}
          <div className="relative flex flex-col min-h-0 bg-[#160C10] lg:col-span-7">
            <div className="relative flex-1 min-h-0 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto w-full overflow-hidden flex items-center justify-center bg-[#160C10]">
              {hasPhoto && viewMode === 'photo' && activePhotoUrl ? (
                <>
                  <AnimatePresence initial={false}>
                    <motion.img
                      key={activePhotoUrl}
                      src={activePhotoUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      onError={() =>
                        setFailedUrls((prev) => ({ ...prev, [activePhotoUrl]: true }))
                      }
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE_ARCH }}
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                  </AnimatePresence>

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
                        className="ui-press focus-ring-dark absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-lg glass-surface-dark text-[#F8F5F1] hover:border-[#DFBE7D] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePhotoIndex((prev) => (prev + 1) % galleryPhotos.length)
                        }
                        aria-label="Próxima foto"
                        className="ui-press focus-ring-dark absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-lg glass-surface-dark text-[#F8F5F1] hover:border-[#DFBE7D] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <ArchitecturalPlate key={project.id} project={project} />
              )}
            </div>

            {/* Bottom controls inside media viewport */}
            <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFBE7D]/18 bg-[#160C10] px-4 sm:px-5 py-3 text-xs text-[#F8F5F1]">
              {hasPhoto ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 rounded-md bg-white/10 p-1" role="group" aria-label="Modo de visualização">
                    <button
                      type="button"
                      onClick={() => setViewMode('photo')}
                      aria-pressed={viewMode === 'photo'}
                      className={`focus-ring-dark px-3 py-2 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                      aria-pressed={viewMode === 'plate'}
                      className={`focus-ring-dark px-3 py-2 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        viewMode === 'plate'
                          ? 'bg-[#DFBE7D] text-[#160C10] font-semibold'
                          : 'text-[#D8CBD0] hover:text-white'
                      }`}
                    >
                      Prancha Técnica
                    </button>
                  </div>

                  {viewMode === 'photo' && galleryPhotos.length > 1 && (
                    <span className="font-numeric text-[11px] text-[#D8CBD0] pl-1" aria-live="polite">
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
                  className="ui-press focus-ring-dark flex items-center gap-1.5 rounded-md border border-[#DFBE7D]/28 px-3 py-2 text-xs text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={prevProject ? `Projeto anterior: ${prevProject.title}` : undefined}
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Anterior
                </button>
                <button
                  type="button"
                  onClick={() => nextProject && onSelectProject(nextProject)}
                  className="ui-press focus-ring-dark flex items-center gap-1.5 rounded-md border border-[#DFBE7D]/28 px-3 py-2 text-xs text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={nextProject ? `Próximo projeto: ${nextProject.title}` : undefined}
                >
                  Próximo
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EASE_ARCH }}
            className="flex flex-col justify-between min-h-0 lg:overflow-y-auto overscroll-contain p-6 sm:p-8 lg:col-span-5"
          >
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
                className="mt-3 font-editorial text-4xl sm:text-5xl font-medium leading-[1.02] tracking-[-0.01em] text-[#1D1216]"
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
                      className="flex items-center gap-3 rounded-md surface-paper px-3.5 py-2.5"
                    >
                      <span
                        className="h-7 w-7 rounded-sm border border-black/15 shrink-0"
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
                className="focus-ring ui-press inline-flex items-center justify-center gap-2 rounded-lg bg-[#6B1D2F] px-5 py-3.5 text-xs font-semibold text-[#F8F5F1] hover:bg-[#4F1321] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Solicitar projeto similar
                <ArrowRight className="h-3.5 w-3.5 text-[#DFBE7D]" />
              </button>

              <span className="text-xs font-numeric text-[#5F4850]">
                {currentIndex + 1} / {projects.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
};
