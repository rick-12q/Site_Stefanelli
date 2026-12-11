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
          ? 'bg-[#1A171D] border border-white/10 hover:border-[#C79E73]/40'
          : 'bg-white/85 border border-[#5F5440]/14 hover:border-[#A36930]/45 shadow-[0_14px_36px_-24px_rgba(28,25,23,0.18)]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="focus-ring flex h-full w-full flex-col text-left cursor-pointer"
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

          {/* Measured scrim for crisp glassmorphic hover action */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-85" />

          {/* Floating glassmorphic index & inspect cue */}
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
            <span className="glass-surface-dark px-3 py-1.5 rounded-lg text-xs font-numeric text-[#F6F4F0] whitespace-nowrap">
              {project.code} · {project.location}
            </span>
            <span className="glass-surface-dark flex h-9 w-9 items-center justify-center rounded-lg text-[#F6F4F0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4 text-[#C79E73]" />
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            {/* Zero-pill metadata line */}
            <div
              className={`flex flex-wrap items-center gap-2 text-xs ${
                isDark ? 'text-[#B8AFA4]' : 'text-[#6E655C]'
              }`}
            >
              <span className="font-medium text-[#A36930]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-numeric">{project.areaSqm} m²</span>
              <span aria-hidden="true">·</span>
              <span className="font-numeric">{project.year}</span>
            </div>

            <h3
              className={`mt-2.5 font-editorial text-2xl sm:text-[26px] font-medium leading-tight tracking-tight ${
                isDark ? 'text-[#F6F4F0]' : 'text-[#1C1917]'
              }`}
            >
              {project.title}
            </h3>

            <p
              className={`mt-2.5 text-sm leading-relaxed line-clamp-2 ${
                isDark ? 'text-[#C6BEB4]' : 'text-[#5F5440]'
              }`}
            >
              {project.summary}
            </p>
          </div>

          <div
            className={`mt-5 flex items-center justify-between border-t pt-4 text-xs font-medium ${
              isDark
                ? 'border-white/10 text-[#C79E73]'
                : 'border-[#5F5440]/10 text-[#5F5440]'
            }`}
          >
            <span className="truncate">{project.scope.slice(0, 2).join(' · ')}</span>
            <span className="shrink-0 ml-3 transition-colors group-hover:text-[#A36930]">
              Explorar estudo
            </span>
          </div>
        </div>
      </button>
    </article>
  );
};
