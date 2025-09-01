export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  bio?: string;
  location?: string;
  skills: string[];
  interests: string[];
  profession?: string;
  company?: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  socialLinks?: {
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    linkedin?: string;
    portfolio?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface Profile {
  id: string;
  userId: string;
  headline: string;
  about: string;
  portfolio: PortfolioItem[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  languages: string[];
  availability: 'available' | 'busy' | 'unavailable';
  lookingFor: string[];
  tags: string[];
  hourlyRate?: number;
  isPublic: boolean;
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  category: string;
  tags: string[];
  createdAt: Date;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  field: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: Date;
  expiryDate?: Date;
  credentialId?: string;
}

export interface Announcement {
  id: string;
  userId: string;
  type: 'simple' | 'project';
  category: AnnouncementCategory;
  subcategory: string;
  title: string;
  description: string;
  location: string;
  coordinates?: { lat: number; lng: number };
  radius: number;
  date: Date;
  deadline?: Date;
  isUrgent: boolean;
  compensation: CompensationType;
  compensationDetails?: string;
  skills: string[];
  tags: string[];
  mediaUrls: string[];
  status: 'active' | 'inactive' | 'completed';
  viewCount: number;
  likeCount: number;
  applicationCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectRole {
  id: string;
  announcementId: string;
  title: string;
  description: string;
  requirements: string[];
  status: 'available' | 'occupied' | 'pending';
  assignedUserId?: string;
  compensation: CompensationType;
  compensationDetails?: string;
}

export interface AnnouncementCategory {
  main: 'creation' | 'service' | 'figurant' | 'project';
  sub: string;
}

export type CompensationType = 'paid' | 'volunteer' | 'service-exchange' | 'collaboration' | 'partnership';

export interface Application {
  id: string;
  announcementId: string;
  userId: string;
  roleId?: string; // For project roles
  message: string;
  portfolioItems: string[];
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn';
  createdAt: Date;
  updatedAt: Date;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  type: 'text' | 'image' | 'video' | 'document' | 'link' | 'announcement';
  mediaUrl?: string;
  announcementId?: string;
  read: boolean;
  createdAt: Date;
}

export interface Conversation {
  id: string;
  participants: string[];
  announcementId?: string;
  lastMessage?: Message;
  unreadCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'message' | 'application' | 'like' | 'match' | 'system';
  title: string;
  message: string;
  data?: any;
  read: boolean;
  createdAt: Date;
}

export interface SearchFilters {
  query?: string;
  location?: string;
  radius?: number;
  category?: AnnouncementCategory;
  compensation?: CompensationType;
  date?: Date;
  isUrgent?: boolean;
  skills?: string[];
  tags?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Navigation types
export interface NavigationItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  subItems?: NavigationItem[];
}

export interface CategoryConfig {
  main: string;
  label: string;
  icon: string;
  subcategories: {
    id: string;
    label: string;
    icon: string;
  }[];
}
