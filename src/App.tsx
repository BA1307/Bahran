import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

// Page imports
import Home from './pages/Home';
import Courses from './pages/Courses';
import AiTraining from './pages/AiTraining';
import AboutUs from './pages/AboutUs';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';

// Define valid routing pages
type Page = 'home' | 'courses' | 'ai-training' | 'about' | 'faq' | 'contact';

export default function App() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  // Read current page from URL hash, fallback to 'home'
  const getPageFromHash = (): Page => {
    const hash = window.location.hash.replace('#', '');
    const validPages: Page[] = ['home', 'courses', 'ai-training', 'about', 'faq', 'contact'];
    return validPages.includes(hash as Page) ? (hash as Page) : 'home';
  };

  const [currentPage, setCurrentPage] = useState<Page>(getPageFromHash());

  // Handle back/forward buttons and initial load deep-linking
  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash();
      setCurrentPage(page);
      // Clean page scroll transition
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Set initial hash if it doesn't exist
    if (!window.location.hash) {
      window.location.hash = 'home';
    } else {
      // Trigger scroll top for initial page render
      window.scrollTo({ top: 0 });
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Programmatic navigation utility
  const navigateTo = (page: string) => {
    window.location.hash = page;
  };

  // Render active page component dynamically
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={navigateTo} onWatchVideo={() => setIsVideoModalOpen(true)} />;
      case 'courses':
        return <Courses />;
      case 'ai-training':
        return <AiTraining />;
      case 'about':
        return <AboutUs />;
      case 'faq':
        return <FAQ />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={navigateTo} onWatchVideo={() => setIsVideoModalOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-fluid-cosmic text-white selection:bg-brand-yellow selection:text-brand-dark antialiased relative flex flex-col justify-between">
      <div>
        {/* Sticky Top Header Navigation */}
        <Header currentPage={currentPage} onNavigate={navigateTo} />

        {/* Dynamic Page Layout Renderer */}
        <main className="relative z-10">
          <div key={currentPage} className="animate-fade-in">
            {renderPage()}
          </div>
        </main>
      </div>

      {/* Comprehensive Footer Block */}
      <Footer onNavigate={navigateTo} />

      {/* Embedded High-Fidelity Mock Video Player Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-brand-dark/80 backdrop-blur-md"
          id="video-player-modal"
        >
          <div className="bg-brand-dark border border-white/10 rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl relative">
            
            {/* Header / Actions bar */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-brand-dark-card text-white">
              <h4 className="font-display font-bold text-sm text-brand-yellow tracking-widest uppercase">
                Digitolabs - Course Intro Walkthrough
              </h4>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-gray-400 hover:text-white font-bold p-1 cursor-pointer"
                id="close-video-modal-btn"
                aria-label="Close video player"
              >
                ✕
              </button>
            </div>

            {/* Video Body Content */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center relative p-8 text-center text-white">
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              
              <div className="z-10 max-w-md space-y-4">
                <div className="w-16 h-16 rounded-full bg-brand-yellow text-brand-dark flex items-center justify-center mx-auto text-xl font-bold animate-pulse">
                  ▶
                </div>
                <h3 className="font-display font-bold text-xl">Digitolabs Walking Tour</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Learn more about our fully loaded hardware laboratories, Scratch code modules, and how our interactive science and Biochemistry training securing student success.
                </p>
                <div className="flex justify-center gap-4 pt-4">
                  <a
                    href="https://wa.me/255658515833?text=Hello%20Digitolabs%20I%20just%20watched%20the%20intro%20video%20and%20want%20to%20know%20more."
                    target="_blank"
                    rel="noreferrer"
                    className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-5 py-2.5 rounded-xl text-xs shadow-md cursor-pointer"
                    id="video-cta-whatsapp"
                  >
                    Ask us on WhatsApp
                  </a>
                  <button
                    onClick={() => setIsVideoModalOpen(false)}
                    className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
                    id="video-cta-close"
                  >
                    Back to Website
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
