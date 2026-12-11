import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { PageRoute } from '../../types/portfolio';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'quem-somos', label: 'Quem Somos' },
  { id: 'contato', label: 'Contato' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isHeroOverlay = currentPage === 'home' && !scrolled && !mobileMenuOpen;

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 lg:px-10">
      <div
        className={`mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 rounded-2xl px-5 sm:px-7 transition-all duration-300 ${
          isHeroOverlay ? 'glass-nav-hero text-[#F8F5F1]' : 'glass-nav-floating text-[#1D1216]'
        }`}
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick('home');
          }}
          className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0`}
        >
          {STUDIO_INFO.brand}
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  handleLinkClick(item.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? isHeroOverlay
                      ? 'text-[#F8F5F1]'
                      : 'text-[#6B1D2F] font-semibold'
                    : isHeroOverlay
                      ? 'text-[#E6DCE0] hover:text-[#DFBE7D]'
                      : 'text-[#473239] hover:text-[#6B1D2F]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] ${
                      isHeroOverlay ? 'bg-[#DFBE7D]' : 'bg-[#6B1D2F]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contato')}
            className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} hidden sm:inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              isHeroOverlay
                ? 'bg-[#DFBE7D] text-[#160C10] hover:bg-[#EBD099]'
                : 'bg-[#6B1D2F] text-[#F8F5F1] hover:bg-[#4F1321]'
            }`}
          >
            Solicitar Projeto
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} flex h-11 w-11 items-center justify-center rounded-xl border border-current/20 md:hidden cursor-pointer`}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Glassmorphic Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-[1280px] rounded-2xl glass-surface-light p-5 md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Menu mobile">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`focus-ring flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6B1D2F] text-[#F8F5F1]'
                        : 'text-[#1D1216] hover:bg-[#6B1D2F]/8'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="text-xs text-[#DFBE7D]">Atual</span>}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('contato')}
                className="focus-ring mt-2 rounded-xl bg-[#DFBE7D] px-4 py-3 text-center text-sm font-semibold text-[#160C10] hover:bg-[#EBD099] transition-colors cursor-pointer"
              >
                Solicitar Projeto
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
