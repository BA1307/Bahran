import { motion } from 'motion/react';
import { Target, Eye, Heart, BookOpen, Star, Sparkles, Check, Users, GraduationCap, Laptop, Award } from 'lucide-react';
import { CountUp } from '../components/CountUp';

export default function AboutUs() {
  const values = [
    {
      title: "Radical Simplicity",
      desc: "We avoid dry, complex technical jargon. We explain logic, code, and computer steps using real-world human examples.",
      icon: Eye
    },
    {
      title: "100% Practical Depth",
      desc: "We do not sell theoretical lectures. Our students spend every minute writing actual documents, spreadsheets formulas, or prompt configurations.",
      icon: Target
    },
    {
      title: "Extreme Inclusivity",
      desc: "Technical skills are for everyone. We design our modules to support absolute beginners, professionals, and students starting from zero.",
      icon: Users
    },
    {
      title: "Uncompromising Quality",
      desc: "Our equipment, laboratories, curriculums, and tutoring metrics are continuously updated to stay at international standards.",
      icon: Award
    }
  ];

  const team = [
    {
      name: "Instructor Josephat",
      role: "Lead Trainer & CEO",
      bio: "Software developer and passionate educator with 8+ years of experience training students and business professionals in East Africa.",
      avatar: "JI"
    },
    {
      name: "Tutor Neema",
      role: "AI & Web Development Instructor",
      bio: "Specialist in modern frontend engineering and AI-assisted web development. Leads our practical AI Website Pipeline courses.",
      avatar: "TN"
    },
    {
      name: "Tutor Baraka",
      role: "Senior Office Apps Expert",
      bio: "Database administrator and certified Microsoft Office expert. Specializes in advanced Excel dashboards, formulas, and prompt engineering integrations.",
      avatar: "TB"
    }
  ];

  return (
    <div className="py-24 relative overflow-hidden text-white min-h-screen">
      {/* Background ambient glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Header Block */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Who We Are</span>
            <h1 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight mt-4">
              Empowering Tanzania's <br />Next Digital Generation
            </h1>
            <p className="text-gray-400 text-sm sm:text-base mt-4 max-w-xl mx-auto">
              Learn how Digitolabs grew from a simple tutoring room into Dar es Salaam’s premier laboratory for hands-on technical skills and computer literacy.
            </p>
          </div>

          {/* Grid: Our Story / Why We Started */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-white/[0.02] border border-white/10 flex flex-col justify-center"
            >
              <h2 className="font-display font-black text-2xl text-white mb-4">Why We Started</h2>
              <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
                <p>
                  Tanzania’s economy is digitizing rapidly, but the conventional school curriculums still treat computers as a luxury or a purely theoretical subject. Students write code or learn Excel on paper blackboards without touching keyboard keys.
                </p>
                <p>
                  We saw a huge digital divide where young adults were graduating from colleges with high honors but zero practical technical confidence to perform day-to-day corporate administrative tasks.
                </p>
                <p>
                  <strong>Digitolabs</strong> was founded to resolve this crisis. We built a physical sandbox laboratory equipped with computers and designed simple, project-centric courses where students learn by doing.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl bg-brand-dark-card border border-white/10 flex flex-col justify-center"
            >
              <h2 className="font-display font-black text-2xl text-white mb-4">Our Vision & Mission</h2>
              
              <div className="space-y-6">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-brand-yellow">
                    <Target className="w-5 h-5" />
                    <h3 className="font-display font-bold text-sm sm:text-base uppercase tracking-wider">Our Mission</h3>
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    To democratize computer literacy, coding, and artificial intelligence frameworks in East Africa, turning students from passive users into confident technical creators.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-brand-yellow">
                    <Eye className="w-5 h-5" />
                    <h3 className="font-display font-bold text-sm sm:text-base uppercase tracking-wider">Our Vision</h3>
                  </div>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                    A futuristic Tanzania where every young person, entrepreneur, and student can seamlessly access and leverage global digital opportunities without technological barriers.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Core Values Section */}
          <div className="mb-24">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight text-center mb-16">
              Our Core Values
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((v, idx) => {
                const ValIcon = v.icon;
                return (
                  <div key={idx} className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 flex gap-5">
                    <div className="w-12 h-12 rounded-xl bg-brand-yellow/10 text-brand-yellow flex items-center justify-center shrink-0">
                      <ValIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-white text-base mb-1.5">{v.title}</h3>
                      <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Statistics Section */}
          <div className="mb-24 p-8 sm:p-12 rounded-3xl bg-brand-dark-card border border-white/10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Graduated Students", value: 500, suffix: "+" },
                { label: "Laboratory Hours", value: 4500, suffix: "+" },
                { label: "Parent Satisfaction", value: 100, suffix: "%" },
                { label: "Practical Projects", value: 1200, suffix: "+" }
              ].map((stat, idx) => (
                <div key={idx}>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-brand-yellow">
                    <CountUp end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-gray-400 mt-2 font-medium tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Meet the Team Section (Placeholder) */}
          <div>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight text-center mb-16">
              Meet Our Instructors
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="p-6 rounded-3xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-yellow to-amber-500 flex items-center justify-center text-brand-dark font-display font-black text-lg shadow-md mb-6">
                    {member.avatar}
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-1">{member.name}</h3>
                  <span className="text-xs text-brand-yellow font-semibold tracking-wider uppercase mb-4 block">
                    {member.role}
                  </span>
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
