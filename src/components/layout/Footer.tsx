import React from 'react';
import { ArrowUp, ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { PageRoute } from '../../types/portfolio';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#160C10] text-[#F8F5F1] border-t border-[#DFBE7D]/18">
      <div className="mx-auto max-w-[1280px] px-6 pt-20 pb-10 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <span className="font-editorial text-3xl font-semibold tracking-[0.2em] text-[#F8F5F1]">
              {STUDIO_INFO.brand}
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8CBD0]">
              Arquitetura e interiores com identidade, técnica e cuidado em Sorocaba.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={STUDIO_INFO.contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-dark ui-press inline-flex items-center gap-2 rounded-lg border border-[#DFBE7D]/25 px-4 py-3 text-xs font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#EBD099] whitespace-nowrap"
              >
                <Instagram className="h-4 w-4 text-[#DFBE7D]" aria-hidden="true" />
                {STUDIO_INFO.contacts.instagramHandle}
              </a>
              <a
                href={STUDIO_INFO.contacts.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring-dark ui-press inline-flex items-center gap-2 rounded-lg border border-[#DFBE7D]/25 px-4 py-3 text-xs font-medium text-[#F8F5F1] hover:border-[#DFBE7D] hover:text-[#EBD099] whitespace-nowrap"
              >
                WhatsApp Direto
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DFBE7D]" aria-hidden="true" />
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
                    className="focus-ring-dark link-rule py-0.5 hover:text-[#F8F5F1] cursor-pointer"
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
                  className="focus-ring-dark link-rule hover:text-[#F8F5F1] break-all"
                >
                  {STUDIO_INFO.contacts.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#DFBE7D]/15 pt-8 text-xs text-[#C6B8BE] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} STEFANELLI — Arquitetura &amp; Design de Interiores.</p>
          <div className="flex items-center gap-6">
            <p>Sorocaba · São Paulo · Brasil</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="focus-ring-dark ui-press group inline-flex items-center gap-2 text-[#D8CBD0] hover:text-[#EBD099] cursor-pointer"
            >
              Voltar ao topo
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#DFBE7D]/25 transition-colors group-hover:border-[#DFBE7D]">
                <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center border-t border-[#DFBE7D]/10 pt-5">
          <p className="footer-credit text-[10px] font-medium tracking-[0.2em] text-[#C6B8BE]">
            DESENVOLVIDO POR{' '}
            <a
              href="https://www.instagram.com/somosid_?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visitar o Instagram da ID Agência de Identidade"
              className="text-[#DFBE7D] transition-colors duration-300 hover:text-[#F8F5F1] hover:underline focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#DFBE7D]"
            >
              ID Agência de identidade
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
