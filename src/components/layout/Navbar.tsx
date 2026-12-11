import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { PageRoute } from '../../types/portfolio';
import { EASE_ARCH } from '../ui/Motion';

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
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const lastY = useRef(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      // Step aside while reading downward, return on any upward intent.
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 220);
        lastY.current = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setHidden(false);
  }, [currentPage]);

  const isHeroOverlay = currentPage === 'home' && !scrolled && !mobileMenuOpen;
  const isHidden = hidden && !mobileMenuOpen;

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 lg:px-10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isHidden ? '-translate-y-[120%]' : 'translate-y-0'
      }`}
    >
      <div
        className={`mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 rounded-xl px-5 sm:px-7 transition-[background-color,border-color,box-shadow,color] duration-500 ${
          isHeroOverlay ? 'glass-nav-hero text-[#F8F5F1]' : 'glass-nav-floating text-[#1D1216]'
        }`}
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleLinkClick('home');
          }}
          aria-label="Stefanelli — página inicial"
          className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} font-editorial text-xl sm:text-[22px] font-semibold tracking-[0.2em] whitespace-nowrap shrink-0`}
        >
          {STUDIO_INFO.brand}
        </a>

        <nav className="hidden md:flex items-center gap-9" aria-label="Navegação principal">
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
                className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} group relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? isHeroOverlay
                      ? 'text-[#F8F5F1]'
                      : 'text-[#6B1D2F]'
                    : isHeroOverlay
                      ? 'text-[#E6DCE0] hover:text-[#F8F5F1]'
                      : 'text-[#473239] hover:text-[#1D1216]'
                }`}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 36 }}
                    className={`absolute inset-x-0 bottom-0.5 h-px ${
                      isHeroOverlay ? 'bg-[#DFBE7D]' : 'bg-[#6B1D2F]'
                    }`}
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 ${
                      isHeroOverlay ? 'bg-[#F8F5F1]/60' : 'bg-[#1D1216]/40'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contato')}
            className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} ui-press hidden sm:inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              isHeroOverlay
                ? 'bg-[#DFBE7D] text-[#160C10] hover:bg-[#EBD099]'
                : 'bg-[#6B1D2F] text-[#F8F5F1] hover:bg-[#4F1321]'
            }`}
          >
            Solicitar Projeto
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`${isHeroOverlay ? 'focus-ring-dark' : 'focus-ring'} ui-press flex h-11 w-11 items-center justify-center rounded-lg border border-current/20 md:hidden cursor-pointer`}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileMenuOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -45 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 45 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, y: -10, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.16 } }}
            transition={{ duration: 0.4, ease: EASE_ARCH }}
            className="mx-auto mt-2 max-w-[1280px] rounded-xl surface-paper p-3 shadow-[0_24px_48px_-24px_rgba(29,18,22,0.35)] md:hidden"
          >
            <nav className="flex flex-col" aria-label="Menu mobile">
              {NAV_ITEMS.map((item, index) => {
                const active = currentPage === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.05 + index * 0.04, ease: EASE_ARCH }}
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`focus-ring flex items-baseline justify-between border-b border-[#6B1D2F]/10 px-3 py-4 text-left transition-colors cursor-pointer last:border-b-0 ${
                      active ? 'text-[#6B1D2F]' : 'text-[#1D1216] hover:text-[#6B1D2F]'
                    }`}
                  >
                    <span className="font-editorial text-2xl font-medium">{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#6B1D2F]" aria-hidden="true" />}
                  </motion.button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('contato')}
                className="focus-ring ui-press mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-[#6B1D2F] px-4 py-3.5 text-sm font-semibold text-[#F8F5F1] hover:bg-[#4F1321] cursor-pointer"
              >
                Solicitar Projeto
                <ArrowRight className="h-4 w-4 text-[#DFBE7D]" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
