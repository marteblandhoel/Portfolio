import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { GalleryPage } from './components/GalleryPage';
import { ContactPage } from './components/ContactPage';
import { ResumePage } from './components/ResumePage';
import { ProjectUXPage } from './components/ProjectUXPage';
import { ProjectWebPage } from './components/ProjectWebPage';
import { ProjectMediaPage } from './components/ProjectMediaPage';
import { ProjectBusinessPage } from './components/ProjectBusinessPage';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={setCurrentPage} />;
      case 'about':
        return <AboutPage onPageChange={setCurrentPage} />;
      case 'gallery':
        return <GalleryPage onPageChange={setCurrentPage} />;
      case 'contact':
        return <ContactPage />;
      case 'resume':
        return <ResumePage />;
      case 'project-ux':
        return <ProjectUXPage onPageChange={setCurrentPage} />;
      case 'project-web':
        return <ProjectWebPage onPageChange={setCurrentPage} />;
      case 'project-media':
        return <ProjectMediaPage onPageChange={setCurrentPage} />;
      case 'project-business':
        return <ProjectBusinessPage onPageChange={setCurrentPage} />;
      default:
        return <HomePage onPageChange={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Toaster />
    </div>
  );
}