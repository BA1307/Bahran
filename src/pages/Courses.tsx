import { motion } from 'motion/react';
import { useState, useRef } from 'react';
import { COURSES } from '../data';
import { Course } from '../types';
import { Laptop, Sparkles, FlaskConical, FileSpreadsheet, FileText, PenTool, Calendar, Award, Code, GraduationCap, ChevronRight, X, PhoneCall, Check } from 'lucide-react';

// Dynamic helper to map icon name string to Lucide React component
const getIcon = (name: string) => {
  switch (name) {
    case 'Laptop': return Laptop;
    case 'Sparkles': return Sparkles;
    case 'FlaskConical': return FlaskConical;
    case 'FileSpreadsheet': return FileSpreadsheet;
    case 'FileText': return FileText;
    case 'PenTool': return PenTool;
    case 'Code': return Code;
    default: return Laptop;
  }
};

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'computer' | 'academic'>('all');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = (category: 'all' | 'computer' | 'academic') => {
    setSelectedCategory(category);
    setActiveIdx(0);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth, children } = sliderRef.current;
      if (children.length > 0 && clientWidth > 0) {
        const childrenArr = Array.from(children) as HTMLElement[];
        const containerLeft = sliderRef.current.getBoundingClientRect().left;
        
        let closestIdx = 0;
        let minDiff = Infinity;
        
        childrenArr.forEach((child, index) => {
          const rect = child.getBoundingClientRect();
          const diff = Math.abs(rect.left - containerLeft);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = index;
          }
        });
        
        if (closestIdx < childrenArr.length) {
          setActiveIdx(closestIdx);
        }
      }
    }
  };

  const scrollToCard = (index: number) => {
    if (sliderRef.current) {
      const childrenArr = Array.from(sliderRef.current.children) as HTMLElement[];
      const targetChild = childrenArr[index];
      if (targetChild) {
        sliderRef.current.scrollTo({
          left: targetChild.offsetLeft - 16, // offset for padding
          behavior: 'smooth'
        });
        setActiveIdx(index);
      }
    }
  };

  // Enriched course list matching the guidelines (no mock/simulated interfaces, real-world Tanzanian practical focus)
  const fullCourses: Course[] = [
    ...COURSES,
    {
      id: 'ai-website-pipeline',
      title: 'AI Website Pipeline',
      description: 'Master the complete pipeline of building and launching fully functional, professional websites. Leverage cutting-edge generative tools to construct stunning, performant frontends, connect databases, and host dynamically.',
      iconName: 'Code',
      category: 'computer',
      details: [
        'Prompt-to-design workflows (Figma wireframes, layout aesthetics)',
        'Rapid component creation with AI coding assistance (HTML, Tailwind, React)',
        'Dynamic features: connecting databases, form submissions, API endpoints',
        'One-click deployment pipelines using premium cloud platforms (Vercel, Cloud Run)',
        'SEO optimization, indexing, and analytics integration basics'
      ]
    }
  ];

  const durationMap: Record<string, string> = {
    'basic-computer': '6 Weeks',
    'ai-mastery': '4 Weeks',
    'biochemistry': '12 Weeks',
    'ms-excel': '4 Weeks',
    'ms-word': '4 Weeks',
    'adobe-illustrator': '4 Weeks',
    'ai-website-pipeline': '6 Weeks'
  };

  const levelMap: Record<string, string> = {
    'basic-computer': 'Beginner',
    'ai-mastery': 'All Levels',
    'biochemistry': 'A-Level',
    'ms-excel': 'Intermediate',
    'ms-word': 'Beginner',
    'adobe-illustrator': 'Beginner',
    'ai-website-pipeline': 'Intermediate to Advanced'
  };

  const filteredCourses = selectedCategory === 'all' 
    ? fullCourses 
    : fullCourses.filter(c => c.category === selectedCategory);

  return (
    <div className="py-24 relative overflow-hidden text-white min-h-screen">
      {/* Background ambient orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Our Curriculum</span>
          <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight mt-4">
            Practical Computer & Tutoring Programs
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
            Choose from our specialized professional computer courses, state-of-the-art AI design programs, or high-performance scientific tutoring.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-16">
          {[
            { id: 'all', label: 'All Curriculums' },
            { id: 'computer', label: 'Professional Computer Applications' },
            { id: 'academic', label: 'Scientific / A-Level Tutoring' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleCategoryChange(tab.id as any)}
              className={`px-5 py-3 rounded-xl font-semibold text-xs transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-brand-yellow text-brand-dark shadow-lg shadow-brand-yellow/10'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Courses Cards Grid - Horizontal Slider/Swiper on Mobile */}
        <div 
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none gap-6 pb-4 w-full md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:overflow-x-visible md:snap-none md:pb-0 max-w-6xl mx-auto scroll-smooth"
        >
          {filteredCourses.map((course, idx) => {
            const Icon = getIcon(course.iconName);
            const duration = durationMap[course.id] || '4 Weeks';
            const level = levelMap[course.id] || 'Beginner';
            
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-brand-yellow/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between h-full relative snap-start min-w-[85vw] sm:min-w-[450px] md:min-w-0 shrink-0 md:shrink"
                id={`course-card-${course.id}`}
              >
                <div>
                  {/* Icon & Category Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-dark transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[9px] font-mono tracking-widest text-brand-yellow bg-brand-yellow/10 px-2.5 py-1 rounded-full uppercase">
                      {course.category}
                    </span>
                  </div>

                  {/* Course Details */}
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-brand-yellow transition-colors mb-3">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>
                </div>

                {/* Meta Rows & Learn More action */}
                <div className="border-t border-white/5 pt-4 mt-auto">
                  <div className="flex justify-between text-xs text-gray-500 mb-6">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Duration: <strong className="text-gray-300">{duration}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>Level: <strong className="text-gray-300">{level}</strong></span>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedCourse(course)}
                    className="w-full bg-white/5 hover:bg-brand-yellow hover:text-brand-dark text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>View Syllabus & Details</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Indicator dots for mobile view */}
        <div className="flex justify-center items-center gap-2 mt-6 md:hidden">
          {filteredCourses.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              className={`h-2 transition-all duration-300 cursor-pointer ${
                activeIdx === index 
                  ? 'w-6 bg-brand-yellow rounded-full' 
                  : 'w-2 bg-white/20 hover:bg-white/40 rounded-full'
              }`}
              aria-label={`Go to course slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Detailed Modal popup */}
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-dark/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-dark border border-white/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
              id="course-detail-modal"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                id="close-course-modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0">
                  {(() => {
                    const ModalIcon = getIcon(selectedCourse.iconName);
                    return <ModalIcon className="w-7 h-7" />;
                  })()}
                </div>
                <div>
                  <span className="text-[9px] tracking-widest bg-brand-yellow/20 text-brand-yellow font-extrabold px-2.5 py-1 rounded-full uppercase">
                    {selectedCourse.category}
                  </span>
                  <h3 className="font-display font-black text-2xl text-white mt-1.5">
                    {selectedCourse.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6">
                {selectedCourse.description}
              </p>

              {/* Laboratory Modules / Course Details */}
              <div className="space-y-4 mb-8">
                <h4 className="font-display font-bold text-sm text-brand-yellow uppercase tracking-widest">
                  What You Will Learn (Hands-On Labs):
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedCourse.details.map((detail, index) => (
                    <div key={index} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/5 border border-white/5">
                      <Check className="w-4 h-4 text-brand-yellow shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-gray-300">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Footer / Call-To-Action */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10 justify-between items-center">
                <div className="text-left">
                  <span className="text-[10px] text-gray-500 uppercase font-mono block">Questions?</span>
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">Chat directly with the instructor</span>
                </div>
                
                <div className="flex gap-3 w-full sm:w-auto">
                  <a
                    href={`https://wa.me/255658515833?text=Hello%20Digitolabs%20I%20want%20to%20enroll%20in%20the%20${encodeURIComponent(selectedCourse.title)}%20course.`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-5 py-3 rounded-xl text-xs sm:text-sm text-center shadow-md cursor-pointer"
                  >
                    Enroll via WhatsApp
                  </a>
                  <button
                    onClick={() => setSelectedCourse(null)}
                    className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3 rounded-xl text-xs sm:text-sm cursor-pointer"
                  >
                    Close Details
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}

      </div>
    </div>
  );
}
