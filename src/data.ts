import { Course, Testimonial, WhyChooseUsItem, HowItWorksStep, Stat } from './types';

export const COURSES: Course[] = [
  {
    id: 'basic-computer',
    title: 'Basic Computer Application',
    description: 'Master the essentials of operating computer systems, file organization, internet safety, and essential business tools.',
    iconName: 'Laptop',
    category: 'computer',
    details: [
      'OS navigation & file systems (Windows & macOS)',
      'Secure web browsing & online safety practices',
      'Effective email communication & collaboration tools',
      'Introduction to typing and digital workspace setups'
    ]
  },
  {
    id: 'ai-mastery',
    title: 'AI Mastery',
    description: 'Boost your productivity. Leverage cutting-edge generative AI tools (ChatGPT, Gemini) for smarter writing, coding, and problem-solving.',
    iconName: 'Sparkles',
    category: 'computer',
    details: [
      'Advanced prompt engineering & dynamic system instructions',
      'Workflows for editing, summary, and academic analysis',
      'Interactive coding assist and professional debugging methods',
      'Ethical AI parameters & integration with everyday work tools'
    ]
  },
  {
    id: 'biochemistry',
    title: 'Biochemistry (A-Level)',
    description: 'Master advanced biology & chemistry concepts, designed to demystify complex chemical reactions, cytology, and physiology to secure your academic A.',
    iconName: 'FlaskConical',
    category: 'academic',
    details: [
      'Physical Chemistry (Equilibrium, Kinetics, Energetics)',
      'Organic Chemistry (Reactions, Mechanisms, Carbonyls)',
      'Cytology, Respiration, Photosynthesis & Membrane Transport',
      'Physiology (Homeostasis, Coordination & Excretion)',
      'Genetics, DNA/RNA Replication & Protein Synthesis',
      'Active Practice with Advanced Past Exam papers'
    ]
  },
  {
    id: 'ms-excel',
    title: 'Microsoft Excel',
    description: 'Discover the full power of spreadsheets, cell formulas, data organization, pivot tables, and automated graphing.',
    iconName: 'FileSpreadsheet',
    category: 'computer',
    details: [
      'Cell referencing, basic formulas & arithmetic syntax',
      'Advanced conditional statements (IF, VLOOKUP, XLOOKUP)',
      'Data sorting, filtering, and pivot tables creation',
      'Building professional, automated dashboards & charts'
    ]
  },
  {
    id: 'ms-word',
    title: 'Microsoft Word',
    description: 'Learn to design, format, draft, and publish high-quality reports, business letters, templates, and academic writings.',
    iconName: 'FileText',
    category: 'computer',
    details: [
      'Page layout configuration, margins & line-spacing styles',
      'Advanced headers, footers, page numbering, and columns',
      'Dynamic indexing, bibliography tools & table of contents',
      'Real-world templates design for office letters & formal briefs'
    ]
  },
  {
    id: 'adobe-illustrator',
    title: 'Adobe Illustrator (Basic)',
    description: 'Unleash your digital art potential. Understand vector pathways, logos, branding, typography, and clean graphic design.',
    iconName: 'PenTool',
    category: 'computer',
    details: [
      'Introduction to vector layout, shapes, and workspace tools',
      'Mastering the Pen Tool, anchor points & Bezier curves',
      'Color theories, interactive palettes, and gradients rendering',
      'Designing custom vector logos, flyers, and creative elements'
    ]
  }
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'hands-on',
    title: 'Hands-on Learning',
    description: 'Every lesson is interactive and project-based. You build actual files, designs, and systems from day one.',
    iconName: 'Cpu'
  },
  {
    id: 'beginner-friendly',
    title: 'Beginner Friendly',
    description: 'We start from absolute zero. No prior technical experience or scientific background is required.',
    iconName: 'Users'
  },
  {
    id: 'affordable',
    title: 'Affordable Pricing',
    description: 'Premium quality education and personalized tutoring priced to be accessible to everyone in Tanzania.',
    iconName: 'BadgePercent'
  },
  {
    id: 'practical',
    title: 'Practical Skills',
    description: 'Learn exact workflows used in modern offices, creative agencies, and global universities.',
    iconName: 'CheckCircle'
  }
];

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Register',
    description: 'Sign up online or reach out directly via WhatsApp to choose your course or tutoring program.'
  },
  {
    stepNumber: '02',
    title: 'Learn',
    description: 'Participate in hands-on, interactive classes with dedicated tutors, group projects, and direct support.'
  },
  {
    stepNumber: '03',
    title: 'Enjoy',
    description: 'Apply your practical digital skills or science confidence to excel in your career, business, and school exams.'
  }
];

export const TESTIMONIALS: Testimonial[] = [];

export const STATS: Stat[] = [
  {
    label: 'Students Trained',
    value: '500+',
    iconName: 'GraduationCap'
  },
  {
    label: 'Verified Courses',
    value: '20+',
    iconName: 'BookOpen'
  },
  {
    label: 'Practical Learning',
    value: '100%',
    iconName: 'Layers'
  }
];

