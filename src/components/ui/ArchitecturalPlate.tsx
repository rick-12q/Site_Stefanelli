import React from 'react';
import { motion } from 'motion/react';
import { ProjectItem } from '../../types/portfolio';
import { EASE_ARCH } from './Motion';

interface ArchitecturalPlateProps {
  project: ProjectItem;
  compact?: boolean;
}

const BLUEPRINT_PATHS: Record<ProjectItem['blueprintVariant'], React.ReactNode> = {
  residence: (
    <g stroke="currentColor" fill="none" strokeWidth="0.9">
      <rect x="44" y="42" width="232" height="148" opacity="0.72" />
      <line x1="44" y1="112" x2="276" y2="112" opacity="0.45" />
      <line x1="152" y1="42" x2="152" y2="190" opacity="0.45" />
      <rect x="172" y="130" width="84" height="44" strokeDasharray="3 3" opacity="0.65" />
      <path d="M 110 112 A 28 28 0 0 1 138 84" opacity="0.65" />
      <circle cx="214" cy="78" r="16" opacity="0.45" />
      <line x1="32" y1="42" x2="32" y2="190" stroke="#DFBE7D" strokeWidth="0.9" opacity="0.8" />
      <line x1="44" y1="204" x2="276" y2="204" stroke="#DFBE7D" strokeWidth="0.9" opacity="0.8" />
    </g>
  ),
  clinic: (
    <g stroke="currentColor" fill="none" strokeWidth="0.9">
      <path d="M 52 178 L 52 54 Q 52 44 62 44 L 258 44 Q 268 44 268 54 L 268 178 Z" opacity="0.72" />
      <path d="M 90 120 Q 140 82 210 120" stroke="#DFBE7D" strokeWidth="1.2" opacity="0.9" />
      <line x1="126" y1="44" x2="126" y2="112" opacity="0.45" />
      <line x1="194" y1="44" x2="194" y2="112" opacity="0.45" />
      <circle cx="160" cy="148" r="20" strokeDasharray="3 3" opacity="0.55" />
    </g>
  ),
  studio: (
    <g stroke="currentColor" fill="none" strokeWidth="0.9">
      <rect x="48" y="48" width="224" height="136" opacity="0.72" />
      <line x1="48" y1="96" x2="272" y2="96" opacity="0.45" />
      <line x1="122" y1="48" x2="122" y2="184" opacity="0.45" />
      <line x1="198" y1="48" x2="198" y2="184" opacity="0.45" />
      <rect x="136" y="114" width="48" height="52" stroke="#DFBE7D" strokeWidth="1.1" opacity="0.9" />
      <line x1="64" y1="68" x2="106" y2="68" opacity="0.55" />
      <line x1="214" y1="68" x2="256" y2="68" opacity="0.55" />
    </g>
  ),
  pavilion: (
    <g stroke="currentColor" fill="none" strokeWidth="0.9">
      <rect x="42" y="56" width="236" height="122" opacity="0.68" />
      <line x1="42" y1="80" x2="278" y2="80" stroke="#DFBE7D" strokeWidth="0.7" opacity="0.55" />
      <line x1="42" y1="96" x2="278" y2="96" stroke="#DFBE7D" strokeWidth="0.7" opacity="0.55" />
      <line x1="42" y1="112" x2="278" y2="112" stroke="#DFBE7D" strokeWidth="0.7" opacity="0.55" />
      <circle cx="222" cy="144" r="22" opacity="0.55" />
      <rect x="66" y="130" width="94" height="32" opacity="0.6" />
    </g>
  ),
  fitness: (
    <g stroke="currentColor" fill="none" strokeWidth="0.9">
      <rect x="40" y="46" width="240" height="140" opacity="0.72" />
      <line x1="40" y1="74" x2="280" y2="74" stroke="#DFBE7D" strokeWidth="1.2" opacity="0.9" />
      <line x1="40" y1="158" x2="280" y2="158" stroke="#DFBE7D" strokeWidth="1.2" opacity="0.9" />
      <rect x="64" y="92" width="56" height="48" opacity="0.55" />
      <rect x="132" y="92" width="56" height="48" opacity="0.55" />
      <rect x="200" y="92" width="56" height="48" opacity="0.55" />
    </g>
  ),
};

export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({ project, compact = false }) => {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#160C10] text-[#F8F5F1] architectural-grid-dark flex flex-col justify-between p-5 sm:p-6">
      <div className="flex items-center justify-between text-xs text-[#DFBE7D]">
        <span className="font-numeric font-medium tracking-wide">Prancha {project.code}</span>
        <span className="font-numeric text-[#D8CBD0]">{project.areaSqm} m²</span>
      </div>

      <div className="my-auto flex items-center justify-center py-2">
        {/* The plate is "drawn" left to right, like a pen crossing the sheet. */}
        <motion.svg
          key={project.id}
          viewBox="0 0 320 220"
          className={`w-full ${compact ? 'max-h-36' : 'max-h-56'} text-[#F8F5F1]/80`}
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.15, ease: EASE_ARCH }}
        >
          {BLUEPRINT_PATHS[project.blueprintVariant]}
        </motion.svg>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-[#DFBE7D]/18 pt-3">
        <div className="flex items-center gap-2">
          {project.materials.map((material) => (
            <div key={material.name} className="flex items-center gap-1.5">
              <span
                className="h-3.5 w-3.5 rounded-sm border border-white/30 shrink-0"
                style={{ backgroundColor: material.hex }}
                title={`${material.name} — ${material.finish}`}
              />
            </div>
          ))}
          <span className="text-[11px] text-[#D8CBD0] ml-1 truncate">
            {project.materials[0]?.name}
          </span>
        </div>
        <span className="text-[11px] font-numeric font-medium text-[#DFBE7D] shrink-0">
          Estudo Técnico
        </span>
      </div>
    </div>
  );
};
