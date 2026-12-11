import React from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { PageRoute } from '../../types/portfolio';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#160C10] text-[#F8F5F1] border-t border-[#DFBE7D]/18">
      <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <span className="font-editorial text-3xl font-semibold tracking-[0.14em] text-[#F8F5F1]">
              {STUDIO_INFO.brand}
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8CBD0]">
              {STUDIO_INFO.tagline} Arquitetura e Design de Interiores em Sorocaba conduzidos por
              Francine Stefanelli e Larissa Andrade.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_INFO.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-dark inline-flex items-center gap-2 rounded-xl border border-[#DFBE7D]/25 bg-[#221218] px-4 py-2.5 text-xs font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] transition-colors whitespace-nowrap"
              >
                <Instagram className="h-4 w-4 text-[#DFBE7D]" />
                {STUDIO_INFO.contacts.instagramHandle}
              </a>
              <a
                href={STUDIO_INFO.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-dark inline-flex items-center gap-2 rounded-xl border border-[#DFBE7D]/25 bg-[#221218] px-4 py-2.5 text-xs font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#DFBE7D] transition-colors whitespace-nowrap"
              >
                WhatsApp Direto
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE7D]" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#DFBE7D]">Navegação</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#D8CBD0]">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'projetos', label: 'Portfólio de Projetos' },
                  { id: 'quem-somos', label: 'Quem Somos' },
                  { id: 'contato', label: 'Contato & Reuniões' },
                ] as { id: PageRoute; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="focus-ring-dark py-0.5 hover:text-[#DFBE7D] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Sorocaba Studio Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#DFBE7D]">
              Escritório Sorocaba
            </h3>
            <div className="mt-4 space-y-3.5 text-sm text-[#D8CBD0]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#DFBE7D] shrink-0" />
                <span>
                  {STUDIO_INFO.address.street}
                  <br />
                  {STUDIO_INFO.address.neighborhood}, {STUDIO_INFO.address.city},{' '}
                  {STUDIO_INFO.address.cep}
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#DFBE7D] shrink-0" />
                <span className="font-numeric">
                  {STUDIO_INFO.contacts.phonePrimary}
                  <br />
                  {STUDIO_INFO.contacts.phoneSecondary}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#DFBE7D] shrink-0" />
                <a
                  href={`mailto:${STUDIO_INFO.contacts.email}`}
                  className="focus-ring-dark hover:text-[#DFBE7D] transition-colors break-all"
                >
                  {STUDIO_INFO.contacts.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#DFBE7D]/15 pt-8 text-xs text-[#C6B8BE] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} STEFANELLI — Arquitetura &amp; Design de Interiores.</p>
          <p>Sorocaba · São Paulo · Brasil</p>
        </div>
      </div>
    </footer>
  );
};
