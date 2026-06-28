export interface Job {
  id: string;
  title: string;
  description: string;
  category: JobCategory;
  location: string;
  coordinates: { latitude: number; longitude: number };
  budget: number;
  budgetType: 'fixed' | 'hourly';
  date: string;
  startTime: string;
  endTime: string;
  duration: string;
  employerId: string;
  employerType: 'household' | 'company';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  skills: string[];
  requirements: string[];
  images: string[];
  featured: boolean;
  urgent: boolean;
  createdAt: string;
  distance?: number;
  rating: number;
  reviewCount: number;
}

export interface Student {
  id: string;
  name: string;
  photo: string;
  university: string;
  major: string;
  year: string;
  bio: string;
  skills: string[];
  languages: string[];
  experience: Experience[];
  availability: string[];
  rating: number;
  completedJobs: number;
  reviews: Review[];
  hourlyRate: number;
  portfolio: string[];
  certificates: string[];
  distance?: number;
  coordinates: { latitude: number; longitude: number };
  phone: string;
  email: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  rating: number;
  openJobs: number;
  location: string;
  coordinates: { latitude: number; longitude: number };
  verified: boolean;
  website: string;
  phone: string;
  email: string;
  distance?: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'voice' | 'system';
  attachment?: string;
}

export interface Conversation {
  id: string;
  participants: { id: string; name: string; photo: string }[];
  lastMessage: Message;
  unreadCount: number;
  isTyping?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  rating: number;
  text: string;
  date: string;
  jobId?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  startDate: string;
  endDate?: string;
  description: string;
  current: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  jobCount: number;
}

export type JobCategory =
  | 'cleaning'
  | 'babysitting'
  | 'gardening'
  | 'moving'
  | 'delivery'
  | 'tutoring'
  | 'laundry'
  | 'pet_care'
  | 'cooking'
  | 'office_help'
  | 'photography'
  | 'graphic_design'
  | 'tech_help'
  | 'elderly_care'
  | 'car_wash'
  | 'shopping'
  | 'event_help'
  | 'other';

export type JobType = 'today' | 'tomorrow' | 'weekend' | 'part_time' | 'full_time';

export type EmployerType = 'household' | 'company';

export interface Notification {
  id: string;
  type: 'job_accepted' | 'new_message' | 'nearby_job' | 'payment_completed' | 'job_reminder' | 'review_request';
  title: string;
  body: string;
  data?: Record<string, string>;
  read: boolean;
  createdAt: string;
}

export interface FilterOptions {
  query: string;
  category: JobCategory | 'all';
  distance: number;
  minPrice: number;
  maxPrice: number;
  jobType: JobType | 'all';
  employerType: EmployerType | 'all';
  sortBy: 'distance' | 'price_low' | 'price_high' | 'rating' | 'newest';
}

export interface PostJobFormData {
  title: string;
  description: string;
  category: JobCategory;
  location: string;
  budget: number;
  budgetType: 'fixed' | 'hourly';
  date: string;
  startTime: string;
  endTime: string;
  employerType: EmployerType;
  images: string[];
  requirements: string;
  skills: string;
}
