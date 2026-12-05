// ============================================================
// TypeScript Types & Interfaces
// Georgia Education Agency
// ============================================================

// ─── Auth ──────────────────────────────────────────────────
export interface User {
  id: string | number;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'user';
  avatar?: string;
  createdAt?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ─── Company Settings ──────────────────────────────────────
export interface CompanySettings {
  id: string;
  companyName: string;
  tagline: string;
  logoUrl?: string;
  about: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  websiteTitle: string;
  websiteDescription: string;
  footerContent: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
}

// ─── University ────────────────────────────────────────────
export interface University {
  id: string;
  name: string;
  slug: string;
  country: string;
  city: string;
  shortDescription: string;
  fullDescription: string;
  logoUrl?: string;
  coverImageUrl?: string;
  galleryImages?: string[];
  officialWebsite?: string;
  programs: string[];
  admissionInfo?: string;
  applicationRequirements?: string;
  featured: boolean;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

// ─── Course Category ───────────────────────────────────────
export type CourseCategory =
  | 'medicine'
  | 'dentistry'
  | 'it'
  | 'business'
  | 'engineering'
  | 'other';

// ─── Course ────────────────────────────────────────────────
export interface Course {
  id: string;
  name: string;
  slug: string;
  category: CourseCategory;
  description: string;
  duration: string;
  admissionRequirements: string;
  imageUrl?: string;
  status: 'published' | 'draft';
  universityFees: UniversityFee[];
  createdAt: string;
  updatedAt: string;
}

// ─── University-specific Fee Record ────────────────────────
export interface UniversityFee {
  id: string;
  courseId: string;
  universityId: string;
  universityName: string;
  programName: string;
  duration: string;
  annualTuitionFee?: number;
  currency: string;
  applicationFee?: number;
  accommodationCost?: number;
  livingExpenses?: number;
  otherExpenses?: number;
  feePeriod: 'annual' | 'monthly' | 'one-time';
  sourceUrl?: string;
  lastVerifiedDate?: string;
  notes?: string;
  verified: boolean;
}

// ─── Blog ──────────────────────────────────────────────────
export type BlogCategory =
  | 'news'
  | 'admission'
  | 'student-life'
  | 'universities'
  | 'scholarships'
  | 'visa'
  | 'general';

export interface Blog {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  content: string;
  coverImageUrl?: string;
  category: BlogCategory;
  author: string;
  seoTitle?: string;
  seoDescription?: string;
  status: 'published' | 'draft';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Update (News & Announcements) ────────────────────────
export type UpdateCategory =
  | 'admission'
  | 'scholarship'
  | 'deadline'
  | 'announcement'
  | 'general';

export interface Update {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  coverImageUrl?: string;
  category: UpdateCategory;
  universityId?: string;
  universityName?: string;
  startDate?: string;
  endDate?: string;
  status: 'published' | 'draft';
  createdAt: string;
  updatedAt: string;
}

// ─── Inquiry ───────────────────────────────────────────────
export type InquiryStatus = 'new' | 'contacted' | 'follow-up' | 'completed';

export interface InquiryNote {
  id: string;
  content: string;
  createdBy: string;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  interestedCourse: string;
  preferredUniversity?: string;
  message: string;
  status: InquiryStatus;
  notes?: InquiryNote[];
  createdAt: string;
  updatedAt: string;
}

// ─── Testimonial ───────────────────────────────────────────
export interface Testimonial {
  id: string;
  studentName: string;
  university: string;
  course: string;
  review: string;
  imageUrl?: string;
  videoUrl?: string;
  rating: number;
}

// ─── Dashboard Stats ───────────────────────────────────────
export interface DashboardStats {
  totalBlogs: number;
  publishedBlogs: number;
  draftBlogs: number;
  totalUniversities: number;
  totalCourses: number;
  newInquiries: number;
  totalInquiries: number;
}

// ─── API Response Wrapper ──────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── Form Types ────────────────────────────────────────────
export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  interestedCourse: string;
  preferredUniversity?: string;
  message: string;
}

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}
