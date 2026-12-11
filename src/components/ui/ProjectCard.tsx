import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { ArchitecturalPlate } from './ArchitecturalPlate';
import { MaskReveal } from './Motion';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  variant?: 'light' | 'dark';
  featuredLayout?: boolean;
  /** Override the image aspect (e.g. to align heights across a bento row). */
  aspectClass?: string;
  revealDelay?: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  variant = 'light',
  featuredLayout = false,
  aspectClass,
  revealDelay = 0,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = Boolean(project.image) && !imageFailed;
  const isDark = variant === 'dark';
  const aspect = aspectClass ?? (featuredLayout ? 'aspect-[16/10]' : 'aspect-[4/3]');

  return (
    <article className="group relative h-full">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`${isDark ? 'focus-ring-dark' : 'focus-ring'} flex h-full w-full flex-col text-left cursor-pointer`}
        aria-label={`Abrir projeto ${project.title}`}
      >
        <MaskReveal className={`relative w-full overflow-hidden rounded-md ${aspect}`} delay={revealDelay}>
          {showPhoto ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover arch-image-zoom"
            />
          ) : (
            <ArchitecturalPlate project={project} compact />
          )}

          <div className="pointer-events-none absolute inset-0 bg-[#160C10]/0 transition-colors duration-500 group-hover:bg-[#160C10]/12" />

          <span
            aria-hidden="true"
            className="hover-reveal glass-surface-dark absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-md text-[#DFBE7D]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </MaskReveal>

        <div className="flex flex-1 flex-col pt-5">
          <div
            className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
              isDark ? 'text-[#D8CBD0]' : 'text-[#5F4850]'
            }`}
          >
            <span className={`font-numeric font-semibold ${isDark ? 'text-[#DFBE7D]' : 'text-[#7A5518]'}`}>
              {project.code}
            </span>
            <span aria-hidden="true" className={`h-px w-4 ${isDark ? 'bg-[#DFBE7D]/40' : 'bg-[#6B1D2F]/30'}`} />
            <span className={`font-medium ${isDark ? 'text-[#F8F5F1]' : 'text-[#6B1D2F]'}`}>
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-numeric">{project.areaSqm} m²</span>
            <span aria-hidden="true">·</span>
            <span className="font-numeric">{project.year}</span>
          </div>

          <h3
            className={`mt-3 font-editorial font-medium leading-[1.05] tracking-[-0.01em] transition-colors duration-300 ${
              featuredLayout ? 'text-[30px] sm:text-[34px]' : 'text-[26px] sm:text-[28px]'
            } ${isDark ? 'text-[#F8F5F1] group-hover:text-[#EBD099]' : 'text-[#1D1216] group-hover:text-[#6B1D2F]'}`}
          >
            {project.title}
          </h3>

          <p
            className={`mt-2.5 max-w-[52ch] text-sm leading-relaxed line-clamp-2 ${
              isDark ? 'text-[#D8CBD0]' : 'text-[#473239]'
            }`}
          >
            {project.summary}
          </p>

          <span
            className={`mt-4 inline-flex self-start items-center gap-1.5 text-xs font-semibold ${
              isDark ? 'text-[#DFBE7D]' : 'text-[#6B1D2F]'
            }`}
          >
            <span className="link-rule pb-0.5">Explorar estudo</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </article>
  );
};
