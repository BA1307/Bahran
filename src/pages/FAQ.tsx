import { motion } from 'motion/react';
import { useState } from 'react';
import { HelpCircle, Search, HelpCircle as HelpIcon, ChevronDown, ChevronUp, FileText, Settings, Award } from 'lucide-react';

interface FaqItem {
  id: number;
  category: 'registration' | 'payments' | 'certificates' | 'general';
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 1,
    category: 'registration',
    question: "How do I register or enroll in a course?",
    answer: "Registration is extremely simple! You can register directly using our online Inquiry Form on the Contact page, or reach out directly to our head of registration via WhatsApp at +255 658 515 833. We will help you select the best cohort timeline."
  },
  {
    id: 2,
    category: 'payments',
    question: "What are your payment terms and options?",
    answer: "We offer highly flexible installment payment terms for our longer courses. You can pay a 50% deposit during registration to book your computer seat, and cover the remaining balance midway through the course. We accept cash, M-Pesa, Tigo Pesa, and bank transfers."
  },
  {
    id: 3,
    category: 'certificates',
    question: "Will I receive an official certificate at the end?",
    answer: "Yes! Every student who successfully completes all course modules, completes the mandatory classroom laboratory projects, and attends at least 85% of classes receives a formal, verified Digitolabs Certificate of Completion."
  },
  {
    id: 4,
    category: 'registration',
    question: "Do you offer online or hybrid classes?",
    answer: "Yes, we offer live interactive online classes for students and adult professionals. However, for absolute beginners, we highly recommend attending our physical, hands-on computer laboratories to receive optimal individual mentorship."
  },
  {
    id: 5,
    category: 'general',
    question: "What are the computer lab requirements?",
    answer: "Absolutely none! Our institute’s laboratory is fully loaded with fast computers for every student during practical hours. If you wish to practice at home, any standard working laptop running Windows 10 or macOS is perfect."
  },
  {
    id: 6,
    category: 'certificates',
    question: "Are your certificates recognized by local employers?",
    answer: "Yes! Our courses focus strictly on industry-standard competencies. Tanzanian companies value practical, hands-on skills (such as advanced Excel reporting and document creation) over traditional certificates."
  },
  {
    id: 7,
    category: 'general',
    question: "What is the AI Website Pipeline course?",
    answer: "The AI Website Pipeline is a modern curriculum where you learn how to combine prompt-engineered web layouts with rapid AI frontend assistance (like React and Tailwind) to design, build, and deploy live, production-ready websites in record time."
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'registration' | 'payments' | 'certificates' | 'general'>('all');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: 'All Questions' },
    { id: 'registration', label: 'Registration & Admissions' },
    { id: 'payments', label: 'Fees & Payments' },
    { id: 'certificates', label: 'Certificates & Value' },
    { id: 'general', label: 'Lab Logistics' }
  ];

  const filteredFaqs = FAQS.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-24 relative overflow-hidden text-white min-h-screen">
      {/* Background ambient orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          {/* Header Block */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Support Center</span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-tight mt-4">
              How Can We Help You?
            </h1>
            <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
              Find instant, clear answers regarding registration processes, payment models, tutoring logistics, and technical hardware.
            </p>
          </div>

          {/* Interactive Search Bar */}
          <div className="relative mb-12 max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 hover:border-white/20 focus:border-brand-yellow focus:outline-none rounded-2xl py-4 pl-12 pr-4 text-sm sm:text-base text-white transition-all shadow-inner"
              id="faq-search-input"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id as any);
                  setExpandedId(null);
                }}
                className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-brand-yellow text-brand-dark shadow-md'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Result count */}
          {searchTerm && (
            <p className="text-xs text-gray-500 mb-6 text-center">
              Found {filteredFaqs.length} results for "{searchTerm}"
            </p>
          )}

          {/* Accordion Questions List */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = expandedId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/15 overflow-hidden transition-all duration-300"
                    id={`faq-item-${faq.id}`}
                  >
                    <button
                      onClick={() => setExpandedId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3 pr-4">
                        <HelpCircle className="w-5 h-5 text-brand-yellow shrink-0" />
                        {faq.question}
                      </span>
                      <span className="text-brand-yellow shrink-0">
                        {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </span>
                    </button>
                    
                    {isOpen && (
                      <div className="p-5 pt-0 text-gray-400 text-xs sm:text-sm border-t border-white/5 bg-brand-dark/25 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 p-8 border border-white/5 rounded-2xl bg-white/[0.01]">
                <p className="text-gray-400 text-sm">No questions matched your search criteria. Try using simpler words like 'payment' or 'excel'.</p>
                <button
                  onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}
                  className="mt-4 text-brand-yellow hover:text-white font-semibold text-xs underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* Quick Contact Footer Help */}
          <div className="mt-20 text-center p-8 rounded-3xl bg-brand-dark-card border border-white/10 max-w-xl mx-auto space-y-4">
            <h3 className="font-display font-bold text-lg text-white">Still Have Questions?</h3>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Our support operators are available from 8:00 AM to 6:00 PM on WhatsApp to assist with registration and schedule details.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/255658515833?text=Hello%20Digitolabs%20I%20have%20questions%20about%20your%20curriculums."
                target="_blank"
                rel="noreferrer"
                className="inline-flex bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-6 py-3 rounded-xl text-xs sm:text-sm shadow-md cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
