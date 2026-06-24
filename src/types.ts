export interface ImageItem {
  id: string;
  name: string;
  src: string;
  file: File;
  width: number;
  height: number;
  size: number;
  type: string;
  rotation: number; // 0, 90, 180, 270 degrees
}

export type PageSize = 'a4' | 'letter' | 'legal' | 'fit';
export type PageOrientation = 'portrait' | 'landscape' | 'auto';
export type PageMargin = 'none' | 'small' | 'medium' | 'large';
export type ImageQuality = 'high' | 'medium' | 'low';

export interface PdfSettings {
  pageSize: PageSize;
  orientation: PageOrientation;
  margin: PageMargin;
  quality: ImageQuality;
  filename: string;
}

export interface HistoryItem {
  id: string;
  filename: string;
  timestamp: number;
  imageCount: number;
  fileSize: string;
}

export interface ConversionProgress {
  status: 'idle' | 'processing' | 'success' | 'error';
  percentage: number;
  message: string;
}

// --- CMS & Admin Dashboard Types ---

export interface CmsHero {
  title: string;
  subtitle: string;
  ctaText: string;
}

export interface CmsFeature {
  id: string;
  title: string;
  desc: string;
  iconName: string;
}

export interface CmsFaq {
  id: string;
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  date: string;
  author: string;
  category: string;
  tags: string[];
  status: 'published' | 'draft';
  views: number;
  seoTitle?: string;
  seoDesc?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: number;
  read: boolean;
  replied?: boolean;
  replyText?: string;
}

export interface AdSettings {
  headerEnabled: boolean;
  headerHtml: string;
  sidebarEnabled: boolean;
  sidebarHtml: string;
  footerEnabled: boolean;
  footerHtml: string;
}

export interface GeneralSettings {
  siteName: string;
  siteLogoText: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  primaryColor: 'rose' | 'indigo' | 'emerald' | 'violet' | 'amber';
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
}

export interface CmsConfig {
  hero: CmsHero;
  features: CmsFeature[];
  faqs: CmsFaq[];
  blogs: BlogPost[];
  messages: ContactMessage[];
  subscribers: string[];
  ads: AdSettings;
  general: GeneralSettings;
}

