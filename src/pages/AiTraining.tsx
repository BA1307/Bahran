import { motion } from 'motion/react';
import { Sparkles, BrainCircuit, Zap, Eye, HelpCircle, Users, Check, ArrowRight, Bot, Cpu, Terminal, Network } from 'lucide-react';

export default function AiTraining() {
  const tools = [
    {
      name: "Prompt Engineering Labs",
      desc: "Master system instructions, dynamic parameters, multi-shot frameworks, and contextual constraint management in ChatGPT, Gemini, and Claude.",
      icon: Terminal,
      color: "from-blue-500 to-cyan-400"
    },
    {
      name: "AI Content Creation",
      desc: "Learn to build high-converting marketing copies, long-form reports, professional emails, and creative scripts in seconds.",
      icon: Sparkles,
      color: "from-amber-400 to-orange-500"
    },
    {
      name: "Coding & Debugging Assistants",
      desc: "Leverage AI models to read files, auto-complete complex statements, detect logical bugs, and explain complicated system structures.",
      icon: Cpu,
      color: "from-purple-500 to-indigo-500"
    },
    {
      name: "AI for Spreadsheet Automation",
      desc: "Instruct AI to auto-generate sophisticated Excel formulas, write functional VBA codes, structure pivot layouts, and organize messy data.",
      icon: Zap,
      color: "from-emerald-400 to-teal-500"
    }
  ];

  const benefits = [
    { title: "Increase Productivity by 10x", desc: "Automate repetitive writing, administrative drafting, and brainstorming steps." },
    { title: "No Tech Background Required", desc: "We explain generative AI using normal, human logic. No coding experience needed." },
    { title: "Stay Ahead in Tanzanian Market", desc: "Equip your resume with a modern skill that is highly sought-after by global companies." },
    { title: "Accelerated Problem-Solving", desc: "Learn to use AI as an infinite mental sparring partner for science, business, or code." }
  ];

  const audiences = [
    { role: "Young Professionals & Clerks", benefit: "Automate office reports, formal letters, and spreadsheets formulas." },
    { role: "University & A-Level Students", benefit: "Summarize huge scientific documents, prepare studies guides, and test your skills." },
    { role: "Entrepreneurs & Creators", benefit: "Write engaging marketing campaigns, design brochures, and structure brand ideas." },
    { role: "Teachers & Tutors", benefit: "Instantly create study curriculums, customizable quizzes, and personalized tests." }
  ];

  return (
    <div className="py-24 relative overflow-hidden text-white min-h-screen">
      {/* Decorative Matrix / Network glow */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-sm">
              <Bot className="w-4 h-4 text-brand-yellow animate-bounce" />
              <span className="text-[10px] uppercase tracking-widest text-brand-yellow font-bold">The Future of Productivity</span>
            </div>
            
            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              Master Generative AI <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-yellow to-amber-300">
                & Prompt Engineering
              </span>
            </h1>
            <p className="text-gray-300 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
              Don’t get left behind. Learn how to leverage cutting-edge tools like ChatGPT, Google Gemini, and Claude to build files, write code, automate work, and learn 10x faster.
            </p>
          </div>

          {/* Grid: What is AI & Why It Matters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="p-3 bg-brand-yellow/10 text-brand-yellow rounded-2xl w-12 h-12 flex items-center justify-center">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                What is AI & Why Matters?
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Artificial Intelligence (AI) is no longer a futuristic sci-fi concept. Today, tools like Large Language Models can read documents, synthesize formulas, analyze code, and design creative images instantly when prompted correctly.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                But AI is only as smart as the person prompting it. At Digitolabs, we teach you **Prompt Engineering**—the art and science of communicating with AI to get precise, professional, and flawless outputs.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
              <div className="relative z-10 space-y-6">
                <h3 className="font-display font-bold text-lg text-brand-yellow uppercase tracking-wider">The Reality Check:</h3>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-red-400/10 text-red-400 flex items-center justify-center font-bold text-xs shrink-0">✕</div>
                    <p className="text-xs sm:text-sm text-gray-300">
                      <strong>AI will not replace humans.</strong> But humans who use AI will replace humans who do not.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-400/10 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                    <p className="text-xs sm:text-sm text-gray-300">
                      <strong>Prompting is a career.</strong> Prompt engineering allows you to get flawless business templates, coding files, or exam guides instantly.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tools You Will Learn Section */}
          <div className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                Practical Labs & AI Tools You Master
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm mt-2">
                Every tool is learned through direct hands-on exercises in our laboratory.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tools.map((t, idx) => {
                const ToolIcon = t.icon;
                return (
                  <div key={idx} className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/15 transition-all group flex gap-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${t.color} flex items-center justify-center text-white shrink-0 shadow-lg`}>
                      <ToolIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-base mb-1.5 group-hover:text-brand-yellow transition-colors">{t.name}</h3>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Who Should Join Section */}
          <div className="p-8 sm:p-12 rounded-3xl bg-brand-dark-card border border-white/10 relative overflow-hidden mb-24">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10">
              <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight text-center mb-12">
                Who is AI Training For?
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {audiences.map((aud, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                    <h4 className="font-display font-bold text-brand-yellow text-sm sm:text-base mb-1.5">{aud.role}</h4>
                    <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{aud.benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Banner */}
          <div className="text-center space-y-6 max-w-3xl mx-auto bg-white/[0.01] border border-white/5 rounded-3xl p-8 sm:p-12">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white">
              Claim Your Seats at Tanzania's <br className="hidden sm:inline" />First Prompt Engineering Camp
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
              Our classrooms fill up fast. Sign up for the next weekend AI Mastery session and take control of your time and work productivity.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="https://wa.me/255658515833?text=Hello%20Digitolabs%20I%20want%20to%20register%20for%20the%20AI%20Mastery%20Training."
                target="_blank"
                rel="noreferrer"
                className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-8 py-3.5 rounded-xl text-xs sm:text-sm shadow-md cursor-pointer"
              >
                Enroll via WhatsApp
              </a>
              <a
                href="#contact"
                className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/10 hover:border-white/20 text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-1"
              >
                <span>Inquire Online</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
