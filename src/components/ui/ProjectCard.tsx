import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';
import { ArchitecturalPlate } from './ArchitecturalPlate';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  variant?: 'light' | 'dark';
  featuredLayout?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  variant = 'light',
  featuredLayout = false,
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showPhoto = Boolean(project.image) && !imageFailed;

  const isDark = variant === 'dark';

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 ${
        isDark
          ? 'bg-[#221218] border border-[#DFBE7D]/18 hover:border-[#DFBE7D]/55'
          : 'bg-white/90 border border-[#6B1D2F]/14 hover:border-[#6B1D2F]/45 shadow-[0_14px_36px_-24px_rgba(29,18,22,0.2)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className={`${isDark ? 'focus-ring-dark' : 'focus-ring'} flex h-full w-full flex-col text-left cursor-pointer`}
        aria-label={`Abrir projeto ${project.title}`}
      >
        <div
          className={`relative w-full overflow-hidden ${
            featuredLayout ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          {showPhoto ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover arch-image-zoom"
            />
          ) : (
            <ArchitecturalPlate project={project} compact />
          )}

          {/* Measured scrim for crisp contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160C10]/70 via-[#160C10]/15 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-90" />

          {/* Floating glassmorphic index & inspect cue */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
            <span className="glass-surface-dark px-3 py-1.5 rounded-lg text-xs font-numeric text-[#F8F5F1] whitespace-nowrap">
              {project.code} · {project.location}
            </span>
            <span className="glass-surface-dark flex h-9 w-9 items-center justify-center rounded-lg text-[#DFBE7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {/* Zero-pill metadata line with WCAG AA contrast */}
            <div
              className={`flex flex-wrap items-center gap-2 text-xs ${
                isDark ? 'text-[#D8CBD0]' : 'text-[#5F4850]'
              }`}
            >
              <span className={`font-semibold ${isDark ? 'text-[#DFBE7D]' : 'text-[#6B1D2F]'}`}>
                {project.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-numeric">{project.areaSqm} m²</span>
              <span aria-hidden="true">·</span>
              <span className="font-numeric">{project.year}</span>
            </div>

            <h3
              className={`mt-2.5 font-editorial text-2xl sm:text-[26px] font-medium leading-tight tracking-tight ${
                isDark ? 'text-[#F8F5F1]' : 'text-[#1D1216]'
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-2.5 text-sm leading-relaxed line-clamp-2 ${
                isDark ? 'text-[#D8CBD0]' : 'text-[#473239]'
              }`}
            >
              {project.summary}
            </p>
          </div>

          <div
            className={`mt-5 flex items-center justify-between border-t pt-4 text-xs font-semibold ${
              isDark
                ? 'border-[#DFBE7D]/15 text-[#DFBE7D]'
                : 'border-[#6B1D2F]/12 text-[#6B1D2F]'
            }`}
          >
            <span className={`truncate font-normal ${isDark ? 'text-[#D8CBD0]' : 'text-[#5F4850]'}`}>
              {project.scope.slice(0, 2).join(' · ')}
            </span>
            <span className="shrink-0 ml-3 transition-colors group-hover:underline">
              Explorar estudo
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
