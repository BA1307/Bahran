import { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, GraduationCap } from 'lucide-react';

const TikTokIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'ai-training', label: 'AI Training' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (pageId: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(pageId);
  };

  return (
    <header
      id="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-brand-dark/90 backdrop-blur-lg shadow-lg border-b border-white/10 py-3'
          : 'bg-brand-dark/40 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2 group cursor-pointer"
            id="logo-link"
          >
            <div className="bg-brand-yellow text-brand-dark p-2 rounded-xl font-bold flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="font-display text-xl tracking-tight leading-none">DL</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl tracking-wider text-white leading-none">Digitolabs</span>
              <span className="text-[9px] tracking-widest text-brand-yellow font-medium uppercase mt-0.5">LEARNING</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-10">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer py-1.5 px-3 rounded-lg ${
                    isActive
                      ? 'text-brand-dark bg-brand-yellow font-extrabold shadow-sm'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Call to Action Button */}
          <div className="hidden xl:flex items-center">
            <button
              onClick={() => handleLinkClick('contact')}
              className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-6 py-2.5 rounded-full text-xs shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer uppercase tracking-wider"
              id="desktop-enroll-btn"
            >
              Enroll Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white p-2 rounded-lg"
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-brand-dark border-b border-white/10 animate-fade-in" id="mobile-menu">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`block w-full text-left py-2 px-3 rounded-xl font-semibold text-sm cursor-pointer ${
                    isActive
                      ? 'text-brand-dark bg-brand-yellow font-extrabold'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4">
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold py-3 rounded-xl text-center text-sm shadow-md cursor-pointer uppercase tracking-wider"
                id="mobile-enroll-btn"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
