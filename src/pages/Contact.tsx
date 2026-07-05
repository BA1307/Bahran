import { motion } from 'motion/react';
import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle, HelpCircle, Laptop, GraduationCap } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    courseInterest: 'basic-computer',
    studentAge: 'adult',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert("Please fill in your name and phone number so we can reach you.");
      return;
    }
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        courseInterest: 'basic-computer',
        studentAge: 'adult',
        message: ''
      });
    }, 1200);
  };

  const contactOptions = [
    {
      label: "Phone Support",
      val: "+255 658 515 833",
      href: "tel:+255658515833",
      desc: "Call us directly for instant registrations.",
      icon: Phone,
      color: "bg-blue-500/10 text-blue-400"
    },
    {
      label: "WhatsApp Operator",
      val: "+255 658 515 833",
      href: "https://wa.me/255658515833?text=Hello%20Digitolabs%20I%20want%20to%20know%20more%20about%20your%20classes.",
      desc: "Fast responses, brochures, and dynamic timetables.",
      icon: MessageSquare,
      color: "bg-emerald-500/10 text-emerald-400"
    },
    {
      label: "Email Desk",
      val: "info@digitolabs.co.tz",
      href: "mailto:info@digitolabs.co.tz",
      desc: "For corporate partnerships and science schedules.",
      icon: Mail,
      color: "bg-amber-500/10 text-amber-400"
    }
  ];

  const times = [
    { days: "Monday - Friday", hours: "08:00 AM - 06:00 PM" },
    { days: "Saturdays", hours: "09:00 AM - 04:00 PM" },
    { days: "Sundays", hours: "Closed" }
  ];

  return (
    <div className="py-24 relative overflow-hidden text-white min-h-screen">
      {/* Ambient glowing fields */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-yellow/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-none px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-brand-yellow font-bold bg-brand-yellow/10 px-3 py-1.5 rounded-full">Contact & Enrollment</span>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-tight mt-4">
              Get In Touch With Our Team
            </h1>
            <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
              Ready to enroll or have some specific questions? Fill out our form or talk directly with our coordinator on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
            
            {/* Left Column: Coordinates & Information */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Coordinates Cards */}
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg text-white mb-4">Direct Contact</h2>
                {contactOptions.map((opt, idx) => {
                  const OptIcon = opt.icon;
                  return (
                    <a
                      key={idx}
                      href={opt.href}
                      target={opt.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="flex gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-brand-yellow/20 hover:bg-white/[0.04] transition-all group"
                    >
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${opt.color}`}>
                        <OptIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-gray-400 text-xs uppercase tracking-wider">{opt.label}</h4>
                        <p className="font-display font-extrabold text-white text-sm sm:text-base mt-0.5 group-hover:text-brand-yellow transition-colors">{opt.val}</p>
                        <p className="text-xs text-gray-500 mt-1">{opt.desc}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              {/* Lab Address and Hours */}
              <div className="p-6 rounded-3xl bg-white/[0.01] border border-white/5 space-y-6">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display font-bold text-white text-sm">Our Physical Laboratory</h4>
                    <p className="text-xs sm:text-sm text-gray-400 mt-1 leading-relaxed">
                      Digitolabs Center, 2nd Floor, Kijitonyama, <br />Dar es Salaam, Tanzania.
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-6 space-y-3">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-5 h-5 text-brand-yellow" />
                    <h4 className="font-display font-bold text-white text-sm">Working Hours</h4>
                  </div>
                  <div className="space-y-2">
                    {times.map((t, idx) => (
                      <div key={idx} className="flex justify-between text-xs sm:text-sm">
                        <span className="text-gray-400">{t.days}</span>
                        <span className="text-gray-300 font-medium">{t.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stylish Embedded Google Map Placeholder */}
              <div className="rounded-3xl border border-white/10 bg-brand-dark-card overflow-hidden h-52 relative flex flex-col justify-end p-4 group">
                {/* Simulated Grid Background to look high-tech and custom */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                
                {/* Decorative abstract map graphics using vectors */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity">
                  <div className="w-24 h-24 rounded-full border border-brand-yellow/30 bg-brand-yellow/5 animate-pulse flex items-center justify-center">
                    <MapPin className="w-8 h-8 text-brand-yellow animate-bounce" />
                  </div>
                  <div className="absolute w-40 h-1 bg-white/5 transform rotate-12"></div>
                  <div className="absolute w-1 h-32 bg-white/5 transform -translate-x-12"></div>
                  <div className="absolute w-32 h-1 bg-white/5 transform translate-y-8 -rotate-45"></div>
                </div>

                <div className="relative z-10 bg-brand-dark/90 border border-white/10 p-3 rounded-xl flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] text-brand-yellow uppercase font-mono tracking-widest block font-bold">Kijitonyama, Dar es Salaam</span>
                    <span className="text-[11px] text-gray-400 block mt-0.5">Physical Sandbox Lab</span>
                  </div>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] font-bold text-brand-yellow hover:underline cursor-pointer bg-white/5 px-2.5 py-1.5 rounded-lg"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>

            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-8 sm:p-10 rounded-3xl bg-brand-dark-card border border-white/10 relative overflow-hidden" id="contact-form-card">
                <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
                
                {formStatus === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16 space-y-6 relative z-10"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display font-black text-2xl text-white">Inquiry Sent Successfully!</h3>
                      <p className="text-gray-300 text-sm leading-relaxed max-w-md mx-auto">
                        Thank you for your interest. Our registration coordinator will review your parameters and reach you on WhatsApp within the next 2-4 hours.
                      </p>
                    </div>
                    <div className="pt-4">
                      <button
                        onClick={() => setFormStatus('idle')}
                        className="bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                    <div>
                      <h2 className="font-display font-black text-xl sm:text-2xl text-white mb-2">Send an Inquiry</h2>
                      <p className="text-xs sm:text-sm text-gray-400">Fill out this quick form and our counselors will assist you shortly.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs sm:text-sm text-gray-400 font-semibold block">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Neema Masawe"
                          className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-brand-yellow focus:outline-none rounded-xl py-3 px-4 text-xs sm:text-sm text-white transition-all"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs sm:text-sm text-gray-400 font-semibold block">WhatsApp / Phone *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. +255 658 515 833"
                          className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-brand-yellow focus:outline-none rounded-xl py-3 px-4 text-xs sm:text-sm text-white transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs sm:text-sm text-gray-400 font-semibold block">Preferred Course</label>
                        <select
                          value={formData.courseInterest}
                          onChange={(e) => setFormData({ ...formData, courseInterest: e.target.value })}
                          className="w-full bg-brand-dark border border-white/5 hover:border-white/10 focus:border-brand-yellow focus:outline-none rounded-xl py-3 px-4 text-xs sm:text-sm text-white transition-all"
                        >
                           <option value="basic-computer">Basic Computer Applications</option>
                          <option value="ai-mastery">AI Mastery & Prompts</option>
                          <option value="ms-excel">Microsoft Excel & Formulas</option>
                          <option value="ai-website-pipeline">AI Website Pipeline</option>
                          <option value="biochemistry">Biochemistry (A-Level)</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs sm:text-sm text-gray-400 font-semibold block">Student Age Group</label>
                        <select
                          value={formData.studentAge}
                          onChange={(e) => setFormData({ ...formData, studentAge: e.target.value })}
                          className="w-full bg-brand-dark border border-white/5 hover:border-white/10 focus:border-brand-yellow focus:outline-none rounded-xl py-3 px-4 text-xs sm:text-sm text-white transition-all"
                        >
                          <option value="teen">Teens / Secondary School</option>
                          <option value="university">University Student</option>
                          <option value="adult">Adult / Professional</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs sm:text-sm text-gray-400 font-semibold block">Your Message / Questions</label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share any special requests, preferred hours, or goals here..."
                        className="w-full bg-white/5 border border-white/5 hover:border-white/10 focus:border-brand-yellow focus:outline-none rounded-xl py-3 px-4 text-xs sm:text-sm text-white transition-all resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={formStatus === 'sending'}
                        className="w-full bg-brand-yellow hover:bg-brand-yellow-hover text-brand-dark font-bold py-4 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-brand-yellow/15 cursor-pointer disabled:opacity-50"
                        id="submit-inquiry-btn"
                      >
                        <Send className="w-4 h-4" />
                        <span>{formStatus === 'sending' ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
                      </button>
                    </div>
                  </form>
                )}

              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
