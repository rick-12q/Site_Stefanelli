import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { PROJECTS } from './data/studioData';
import { PageRoute, ProjectCategory, ProjectFilter, ProjectItem } from './types/portfolio';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ProjectModal } from './components/ui/ProjectModal';
import { EASE_ARCH } from './components/ui/Motion';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['home', 'projetos', 'quem-somos', 'contato'];

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Stefanelli Interiores | Arquitetura e Design de Interiores em Sorocaba',
  projetos: 'Projetos de Arquitetura e Interiores | Stefanelli Interiores',
  'quem-somos': 'Quem Somos | Stefanelli Interiores',
  contato: 'Contato | Stefanelli Interiores em Sorocaba',
};

function readRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace('#', '').trim() as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => readRouteFromHash());
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('Todos');
  const [contactCategory, setContactCategory] = useState<ProjectCategory>('Residencial');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(readRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  const handleNavigate = (page: PageRoute, category?: ProjectCategory) => {
    if (page === 'projetos') {
      setProjectFilter(category ?? 'Todos');
    }
    if (page === 'contato' && category) {
      setContactCategory(category);
    }
    if (page === currentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
  };

  // Reset scroll once the outgoing page has left, so the exit never jumps
  // and the incoming page always starts at its top.
  const handleExitComplete = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.getElementById('conteudo')?.focus({ preventScroll: true });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F8F5F1] text-[#1D1216]">
        <a
          href="#conteudo"
          className="skip-link focus-ring rounded-xl bg-[#6B1D2F] px-4 py-3 text-sm font-semibold text-[#F8F5F1]"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('conteudo')?.focus();
          }}
        >
          Pular para o conteúdo
        </a>

        <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

        <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
          <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
            <motion.div
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.4, ease: EASE_ARCH } }}
              exit={{ opacity: 0, transition: { duration: 0.18, ease: [0.7, 0, 0.84, 0] } }}
            >
              {currentPage === 'home' && (
                <HomePage onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
              )}

              {currentPage === 'projetos' && (
                <ProjectsPage
                  activeFilter={projectFilter}
                  onFilterChange={setProjectFilter}
                  onSelectProject={setSelectedProject}
                />
              )}

              {currentPage === 'quem-somos' && (
                <AboutPage onNavigate={(page) => handleNavigate(page)} />
              )}

              {currentPage === 'contato' && <ContactPage initialCategory={contactCategory} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={(page) => handleNavigate(page)} />

        <ProjectModal
          project={selectedProject}
          projects={PROJECTS}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onRequestConsultation={(category) => handleNavigate('contato', category)}
        />
      </div>
    </MotionConfig>
  );
}
