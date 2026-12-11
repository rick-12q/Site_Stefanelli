import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS } from './data/studioData';
import { PageRoute, ProjectCategory, ProjectFilter, ProjectItem } from './types/portfolio';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ProjectModal } from './components/ui/ProjectModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['home', 'projetos', 'quem-somos', 'contato'];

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
    const onHashChange = () => {
      setCurrentPage(readRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, category?: ProjectCategory) => {
    if (page === 'projetos') {
      setProjectFilter(category ?? 'Todos');
    }
    if (page === 'contato' && category) {
      setContactCategory(category);
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F1] text-[#1D1216]">
      <Navbar currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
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
  );
}
