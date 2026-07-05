export interface Course {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamically render Lucide icons
  badge?: string;
  category: 'computer' | 'academic';
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatarSeed: string; // seed for picsum or avatar generator
  rating: number;
}

export interface Stat {
  label: string;
  value: string;
  iconName: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}
