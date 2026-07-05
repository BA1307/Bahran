import { ArrowUp, Mail, Phone, MapPin, Sparkles, MessageSquare, Laptop } from 'lucide-react';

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

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (pageId: string) => {
    onNavigate(pageId);
    handleScrollToTop();
  };

  const quickLinks = [
    { id: 'home', label: 'Home' },
    { id: 'courses', label: 'Courses' },
    { id: 'ai-training', label: 'AI Training' },
    { id: 'about', label: 'About Us' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  const courseLinks = [
    { id: 'courses', label: 'Basic Computer Application' },
    { id: 'ai-training', label: 'AI Mastery & Prompts' },
    { id: 'courses', label: 'Microsoft Excel & Dashboards' },
    { id: 'courses', label: 'Biochemistry (A-Level)' }
  ];

  return (
    <footer className="bg-transparent text-gray-400 pt-16 pb-8 border-t border-white/5 relative" id="site-footer">
      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand details */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
              className="inline-flex items-center gap-2 group cursor-pointer"
              id="footer-logo-link"
            >
              <div className="bg-brand-yellow text-brand-dark p-2 rounded-xl font-bold flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                <span className="font-display text-lg tracking-tight leading-none">DL</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-base tracking-wider text-white leading-none">Digitolabs</span>
                <span className="text-[9px] tracking-widest text-brand-yellow font-medium uppercase mt-0.5">LEARNING</span>
              </div>
            </a>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Empowering Tanzania’s next digital generation and academic scholars. We offer practical, project-based computer courses and personalized tutoring.
            </p>

            {/* Social Media Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.tiktok.com/@mkai_learning"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-yellow hover:text-brand-dark border border-white/5 hover:border-brand-yellow flex items-center justify-center transition-all cursor-pointer"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/255658515833"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-yellow hover:text-brand-dark border border-white/5 hover:border-brand-yellow flex items-center justify-center transition-all cursor-pointer"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="tel:+255658515833"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-brand-yellow hover:text-brand-dark border border-white/5 hover:border-brand-yellow flex items-center justify-center transition-all cursor-pointer"
                aria-label="Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleLinkClick(link.id)}
                    className="hover:text-brand-yellow transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Courses quick access */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Our Courses</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {courseLinks.map((course, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(course.id)}
                    className="hover:text-brand-yellow transition-colors cursor-pointer text-left"
                  >
                    {course.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                <span>WhatsApp: +255 658 515 833</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                <a href="mailto:info@digitolabs.co.tz" className="break-all hover:text-brand-yellow transition-colors">info@digitolabs.co.tz</a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                <span>Kijitonyama, Dar es Salaam, Tanzania</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <p>© 2026 Digitolabs. All Rights Reserved.</p>
            <div className="flex items-center gap-3">
              <a href="#privacy" onClick={(e) => { e.preventDefault(); handleLinkClick('faq'); }} className="hover:text-gray-300 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#terms" onClick={(e) => { e.preventDefault(); handleLinkClick('faq'); }} className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            </div>
          </div>
          
          {/* Scroll to Top Circle button */}
          <button
            onClick={handleScrollToTop}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-brand-yellow hover:text-brand-dark text-gray-400 transition-all cursor-pointer shadow-md"
            aria-label="Scroll to top"
            id="scroll-to-top-btn"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
