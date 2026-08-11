export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  details: string[];
  benefits: string[];
}

export interface SolutionItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
  badge?: string;
  demoDetails: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Sécurité' | 'Formation' | 'Bases de Données' | 'All';
  description: string;
  longDescription?: string;
  technologies: string[];
  image: string;
  galleryImages: { url: string; caption: string }[];
  clientSector?: string;
  impactMetrics?: string[];
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  initials: string;
  quote: string;
  rating: number;
}

export interface DemoRequestData {
  solutionTitle: string;
  fullName: string;
  email: string;
  phone?: string;
  companyName: string;
  preferredDate?: string;
  message?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
}

export interface QuoteEstimateRequest {
  serviceType: string;
  projectScope: string;
  timeline: string;
  budgetRange: string;
  fullName: string;
  email: string;
  company?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
