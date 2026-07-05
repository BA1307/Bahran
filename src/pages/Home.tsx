import { motion } from 'motion/react';
import { Play, Sparkles, AlertTriangle, CheckCircle, GraduationCap, Users, Star, ArrowRight, Laptop, FileSpreadsheet, Heart, Check, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { CountUp } from '../components/CountUp';

interface HomeProps {
  onNavigate: (page: string) => void;
  onWatchVideo: () => void;
}

export default function Home({ onNavigate, onWatchVideo }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const problems = [
    {
      title: "Too Much Theory, No Practice",
      desc: "Traditional computer courses rely heavily on lectures. Students memorize steps instead of actually building files, creating designs, or prompt engineering.",
      icon: AlertTriangle,
      color: "text-red-400 bg-red-400/10 border-red-400/20"
    },
    {
      title: "High Barriers to Entry",
      desc: "Many institutes assume students already possess advanced knowledge or access to high-end computers, which alienates absolute beginners.",
      icon: AlertTriangle,
      color: "text-amber-400 bg-amber-400/10 border-amber-400/20"
    },
    {
      title: "Outdated Curriculums",
      desc: "Technologies move fast. Most syllabuses miss critical skills like prompt engineering with ChatGPT/Gemini, digital branding, or interactive development modules.",
      icon: AlertTriangle,
      color: "text-rose-400 bg-rose-400/10 border-rose-400/20"
    }
  ];

  const solutions = [
    {
      title: "100% Practical Laboratories",
      desc: "Every concept learned is practiced immediately. You create actual digital sheets, custom branding assets, and working coding projects.",
      icon: CheckCircle,
      color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20"
    },
    {
      title: "Designed from Zero",
      desc: "We explain concepts in simple, jargon-free English and Swahili. Perfect for absolute beginners, business owners, and students of all backgrounds.",
      icon: CheckCircle,
      color: "text-teal-400 bg-teal-400/10 border-teal-400/20"
    },
    {
      title: "Modern AI Integrated Flow",
      desc: "We teach tools of the future. Every course includes guidance on how to use generative AI to accelerate your workflow, writing, and problem-solving.",
      icon: CheckCircle,
      color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20"
    }
  ];

  const featuredCourses = [
    {
      title: "AI Mastery",
      desc: "Leverage generative AI tools (ChatGPT, Gemini) for smarter writing, coding, and day-to-day administrative problem-solving.",
      icon: Sparkles,
      duration: "4 Weeks",
      level: "Beginner to Advanced",
      badge: "Most Popular",
      id: "ai-mastery"
    },
    {
      title: "Basic Computer Application",
      desc: "Master the essentials of operating computer systems, secure browsing, emailing, and structural digital workflow setup.",
      icon: Laptop,
      duration: "6 Weeks",
      level: "Absolute Beginner",
      badge: "Essentials",
      id: "basic-computer"
    },
    {
      title: "Microsoft Excel & Dashboards",
      desc: "Unlock the full power of spreadsheet arithmetic, VLOOKUP/XLOOKUP formulas, pivot tables, and interactive dashboards.",
      icon: FileSpreadsheet,
      duration: "4 Weeks",
      level: "Intermediate",
      badge: "Corporate Favorite",
      id: "ms-excel"
    }
  ];

  const successMetrics = [
    { label: "Graduated Students", value: 500, suffix: "+", icon: GraduationCap },
    { label: "Hands-on Projects Completed", value: 1200, suffix: "+", icon: Laptop },
    { label: "Satisfaction Rate", value: 100, suffix: "%", icon: Heart },
    { label: "Interactive Hours", value: 4500, suffix: "+", icon: Users }
  ];

  const testimonials = [
    {
      name: "Jackline Temu",
      role: "Business Owner",
      quote: "The Excel and AI Mastery course completely changed how I track inventory and write marketing copies. I started with zero skills, but now I do everything on my laptop!",
      rating: 5,
      avatar: "JT"
    },
    {
      name: "Baraka Msuya",
      role: "A-Level Student",
      quote: "The biochemistry tutoring gave me the confidence to pass my NECTA exams with an A. The explanation of carbon chemistry was incredibly logical and visual.",
      rating: 5,
      avatar: "BM"
    },
    {
      name: "Amani Mwangi",
      role: "Web Operations Specialist",
      quote: "The AI Website Pipeline course was incredible. Within weeks, I built and launched my company's landing page using modern AI-driven frameworks and secure hosting. It saved us thousands in developer fees!",
      rating: 5,
      avatar: "AM"
    }
  ];

  const homeFaqs = [
    {
      q: "Where is Digitolabs located?",
      a: "We are proudly based in Dar es Salaam, Tanzania. We offer physical, hands-on classes in our fully equipped computer laboratory as well as personalized online/hybrid sessions."
    },
    {
      q: "Do I need to own a computer to enroll?",
      a: "No! Our computer laboratory is equipped with fast computers for every student during practical sessions. However, having a personal computer at home is highly recommended for practicing outside of class."
    },
    {
      q: "Will I receive a certificate of completion?",
      a: "Yes! Every student who completes all laboratory practical assignments and passes their final course project receives an official Digitolabs Certificate of Completion."
    }
  ];

  return (
    <div className="relative overflow-hidden pt-16">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center py-20 bg-transparent text-white overflow-hidden" id="hero">
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-yellow/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10 w-full">
          <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 flex flex-col items-center"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm shadow-inner">
                <Sparkles className="w-4 h-4 text-brand-yellow animate-pulse" />
                <span className="text-[10px] sm:text-xs uppercase tracking-widest text-brand-yellow font-bold">Empowering Tanzania's Future</span>
              </div>

              {/* Title */}
              <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.05]">
                Unlock In-Demand <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow via-amber-400 to-amber-300 drop-shadow-sm">
                  Digital & AI Skills
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
                Computer training for beginners, professionals, and academic scholars in Tanzania. Practical digital skills designed for career growth, business efficiency, and scientific success.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
                <button
                  onClick={() => onNavigate('courses')}
                  className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:shadow-brand-yellow/10 transition-all transform hover:-translate-y-0.5 text-base cursor-pointer"
                  id="hero-enroll-cta"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={onWatchVideo}
                  className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 border border-white/10 hover:border-white/20 transition-all text-base cursor-pointer"
                  id="hero-video-cta"
                >
                  <Play className="w-4 h-4 text-brand-yellow fill-brand-yellow" />
                  <span>Watch Intro Video</span>
                </button>
              </div>

              {/* Stats Highlights */}
              <div className="grid grid-cols-2 gap-6 sm:gap-12 pt-12 border-t border-white/10 mt-12 max-w-md w-full text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-yellow/10 text-brand-yellow">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-black text-white leading-none">
                      <CountUp end={14280} suffix="+" />
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Total Visitors</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-brand-blue/10 text-brand-yellow">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-display font-black text-white leading-none">
                      <CountUp end={8950} suffix="+" />
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Social Followers</div>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM WE SOLVE SECTION */}
      <section className="py-24 border-t border-white/5 relative bg-white/[0.01]">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Our Core Purpose</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight mt-4">
                The Gap We Bridge in Tech Education
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mt-4">
                Many modern courses miss the point. Here is how we redefine the educational experience for Tanzanian students.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mt-12">
              {/* Left Column: The Barriers */}
              <div className="space-y-6">
                <h3 className="text-xl font-display font-bold text-red-400 flex items-center gap-2">
                  <span>The Obsolete Standard</span>
                </h3>
                {problems.map((p, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl border ${p.color} transition-all duration-300`}>
                    <h4 className="font-display font-semibold text-white text-base flex items-center gap-3">
                      <p.icon className="w-5 h-5 shrink-0" />
                      {p.title}
                    </h4>
                    <p className="text-gray-400 text-sm mt-2 leading-relaxed">{p.desc}</p>
                  </div>
                ))}
              </div>

              {/* Right Column: The Solution */}
              <div className="space-y-6">
                <h3 className="text-xl font-display font-bold text-emerald-400 flex items-center gap-2">
                  <span>The Digitolabs Method</span>
                </h3>
                {solutions.map((s, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl border ${s.color} bg-white/[0.02] shadow-sm`}>
                    <h4 className="font-display font-semibold text-white text-base flex items-center gap-3">
                      <s.icon className="w-5 h-5 text-emerald-400 shrink-0" />
                      {s.title}
                    </h4>
                    <p className="text-gray-300 text-sm mt-2 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COURSES SECTION */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Top Programs</span>
                <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-4">
                  Explore Featured Courses
                </h2>
                <p className="text-gray-400 text-sm mt-2">
                  Hands-on laboratory training led by passionate tutors who support you individually.
                </p>
              </div>
              <button
                onClick={() => onNavigate('courses')}
                className="group inline-flex items-center gap-2 text-brand-yellow font-bold hover:text-white transition-colors text-sm cursor-pointer shrink-0"
              >
                <span>View All Courses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredCourses.map((c, idx) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-brand-yellow/30 hover:bg-white/[0.04] transition-all flex flex-col justify-between group h-full relative"
                  >
                    {c.badge && (
                      <span className="absolute top-4 right-4 text-[9px] uppercase tracking-widest bg-brand-yellow/20 text-brand-yellow font-extrabold px-2.5 py-1 rounded-full">
                        {c.badge}
                      </span>
                    )}
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-brand-yellow mb-6">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-white mb-2">{c.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6">{c.desc}</p>
                    </div>

                    <div className="border-t border-white/5 pt-4 mt-auto flex flex-col gap-2">
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Duration: <strong className="text-gray-300">{c.duration}</strong></span>
                        <span>Level: <strong className="text-gray-300">{c.level}</strong></span>
                      </div>
                      <button
                        onClick={() => onNavigate('courses')}
                        className="mt-4 w-full py-2.5 rounded-xl bg-white/5 hover:bg-brand-yellow hover:text-brand-dark font-semibold text-xs text-white transition-all cursor-pointer text-center"
                      >
                        Learn More
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 border-t border-white/5 relative bg-white/[0.01]">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">The Digitolabs Experience</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-4">
                Why Students Choose Us
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mt-4">
                We combine modern facilities, interactive methods, and individualized feedback to ensure real learning.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Project-Based Learning", desc: "No boring lectures. You will actively build files, edit documents, and write real system commands.", icon: Laptop },
                { title: "Individual Mentorship", desc: "Our classroom density remains low. This means a dedicated tutor will support you at every turn.", icon: Users },
                { title: "Flexible Timelines", desc: "Choose between dynamic weekday classes, Saturday sessions, or curated virtual classes.", icon: Sparkles },
                { title: "Affordable Payments", desc: "Flexible installment methods and realistic prices matching Tanzanian budgets.", icon: CheckCircle }
              ].map((item, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] hover:border-white/15 transition-all">
                  <div className="p-3 bg-brand-yellow/10 text-brand-yellow rounded-xl w-11 h-11 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-bold text-white text-base mb-2">{item.title}</h4>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDENT SUCCESS SECTION */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-5xl mx-auto bg-brand-dark-card border border-white/10 rounded-3xl p-8 sm:p-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold">Tangible Impact</span>
                <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight mt-3">
                  Our Track Record <br />Speak Volumes
                </h2>
                <p className="text-gray-400 text-sm sm:text-base mt-4 leading-relaxed">
                  We measure our success through the transformation of our students. From young kids writing their first lines of code to office clerks automating complex spreadsheets, our numbers represent real digital empowerment.
                </p>
                <div className="pt-6">
                  <button
                    onClick={() => onNavigate('about')}
                    className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-xl border border-white/10 text-sm transition-all cursor-pointer"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {successMetrics.map((m, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 text-center">
                    <div className="text-brand-yellow mb-2 flex justify-center">
                      <m.icon className="w-6 h-6" />
                    </div>
                    <div className="text-3xl sm:text-4xl font-display font-black text-white">
                      <CountUp end={m.value} suffix={m.suffix} />
                    </div>
                    <div className="text-xs text-gray-400 mt-2 font-medium">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 border-t border-white/5 relative bg-white/[0.01]">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Student Reviews</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-4">
                What Our Graduates Say
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                Real feedback from business owners, students, and parents in Dar es Salaam.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-brand-yellow mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed italic mb-6">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <div className="w-10 h-10 rounded-full bg-brand-yellow text-brand-dark font-display font-black flex items-center justify-center text-xs">
                      {t.avatar}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-white text-sm">{t.name}</h4>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. QUICK FAQ SECTION */}
      <section className="py-24 border-t border-white/5 relative">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Got Questions?</span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mt-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-400 text-sm mt-2">
                Quick answers to our most popular questions. To explore all queries, head to our <button onClick={() => onNavigate('faq')} className="text-brand-yellow font-semibold underline hover:text-white cursor-pointer">FAQ page</button>.
              </p>
            </div>

            <div className="space-y-4">
              {homeFaqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={index}
                    className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left text-white font-semibold text-sm sm:text-base hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-5 h-5 text-brand-yellow shrink-0" />
                        {faq.q}
                      </span>
                      <span className="text-xl text-brand-yellow ml-2">{isOpen ? '−' : '+'}</span>
                    </button>
                    
                    {isOpen && (
                      <div className="p-5 pt-0 text-gray-400 text-xs sm:text-sm border-t border-white/5 bg-brand-dark/20 leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL-TO-ACTION */}
      <section className="py-24 border-t border-white/5 relative bg-gradient-to-br from-brand-dark via-brand-dark-card to-brand-dark">
        <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 text-center">
          <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              Ready to Upgrade Your <br className="hidden sm:inline" />Digital Confidence?
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Join Digitolabs today. Register for your chosen course or schedule a free consultation with our head tutor on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-8 py-4 rounded-xl text-sm sm:text-base shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Enroll Online Now
              </button>
              <a
                href="https://wa.me/255658515833"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-xl border border-white/10 hover:border-white/20 text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
