import { mockBlogs } from '../data/mockData/blogs';
import { mockCourses } from '../data/mockData/courses';
import { mockInquiries } from '../data/mockData/inquiries';
import { mockUniversities } from '../data/mockData/universities';
import { mockUpdates } from '../data/mockData/updates';
import type { Blog, Course, Inquiry, University, Update, UniversityFee, InquiryNote } from '../types';

// ============================================================
// MOCK SERVICE LAYER
// All functions simulate async API calls using mock data.
// Replace each function body with an apiService call when
// the backend is ready — zero component rewrites required.
// ============================================================

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

// ─── In-Memory Store (mutable for CRUD simulation) ─────────
let universities = [...mockUniversities];
let courses = [...mockCourses];
let blogs = [...mockBlogs];
let updates = [...mockUpdates];
let inquiries = [...mockInquiries];

// ─── Universities ───────────────────────────────────────────
export const universityService = {
  async getAll(): Promise<University[]> {
    await delay();
    return [...universities];
  },
  async getPublished(): Promise<University[]> {
    await delay();
    return universities.filter((u) => u.status === 'published');
  },
  async getFeatured(): Promise<University[]> {
    await delay();
    return universities.filter((u) => u.status === 'published' && u.featured);
  },
  async getBySlug(slug: string): Promise<University | undefined> {
    await delay();
    return universities.find((u) => u.slug === slug);
  },
  async getById(id: string): Promise<University | undefined> {
    await delay();
    return universities.find((u) => u.id === id);
  },
  async create(data: Omit<University, 'id' | 'createdAt' | 'updatedAt'>): Promise<University> {
    await delay();
    const newU: University = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    universities = [newU, ...universities];
    return newU;
  },
  async update(id: string, data: Partial<University>): Promise<University> {
    await delay();
    universities = universities.map((u) =>
      u.id === id ? { ...u, ...data, updatedAt: new Date().toISOString() } : u,
    );
    return universities.find((u) => u.id === id)!;
  },
  async delete(id: string): Promise<void> {
    await delay();
    universities = universities.filter((u) => u.id !== id);
  },
};

// ─── Courses ────────────────────────────────────────────────
export const courseService = {
  async getAll(): Promise<Course[]> {
    await delay();
    return [...courses];
  },
  async getPublished(): Promise<Course[]> {
    await delay();
    return courses.filter((c) => c.status === 'published');
  },
  async getBySlug(slug: string): Promise<Course | undefined> {
    await delay();
    return courses.find((c) => c.slug === slug);
  },
  async getById(id: string): Promise<Course | undefined> {
    await delay();
    return courses.find((c) => c.id === id);
  },
  async create(data: Omit<Course, 'id' | 'createdAt' | 'updatedAt'>): Promise<Course> {
    await delay();
    const newC: Course = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    courses = [newC, ...courses];
    return newC;
  },
  async update(id: string, data: Partial<Course>): Promise<Course> {
    await delay();
    courses = courses.map((c) =>
      c.id === id ? { ...c, ...data, updatedAt: new Date().toISOString() } : c,
    );
    return courses.find((c) => c.id === id)!;
  },
  async delete(id: string): Promise<void> {
    await delay();
    courses = courses.filter((c) => c.id !== id);
  },
  async addFee(courseId: string, fee: Omit<UniversityFee, 'id'>): Promise<Course> {
    await delay();
    const newFee: UniversityFee = { ...fee, id: String(Date.now()) };
    courses = courses.map((c) =>
      c.id === courseId
        ? { ...c, universityFees: [...c.universityFees, newFee] }
        : c,
    );
    return courses.find((c) => c.id === courseId)!;
  },
  async updateFee(courseId: string, feeId: string, data: Partial<UniversityFee>): Promise<Course> {
    await delay();
    courses = courses.map((c) =>
      c.id === courseId
        ? {
            ...c,
            universityFees: c.universityFees.map((f) =>
              f.id === feeId ? { ...f, ...data } : f,
            ),
          }
        : c,
    );
    return courses.find((c) => c.id === courseId)!;
  },
  async deleteFee(courseId: string, feeId: string): Promise<Course> {
    await delay();
    courses = courses.map((c) =>
      c.id === courseId
        ? { ...c, universityFees: c.universityFees.filter((f) => f.id !== feeId) }
        : c,
    );
    return courses.find((c) => c.id === courseId)!;
  },
};

// ─── Blogs ──────────────────────────────────────────────────
export const blogService = {
  async getAll(): Promise<Blog[]> {
    await delay();
    return [...blogs];
  },
  async getPublished(): Promise<Blog[]> {
    await delay();
    return blogs
      .filter((b) => b.status === 'published')
      .sort((a, b) => new Date(b.publishedAt!).getTime() - new Date(a.publishedAt!).getTime());
  },
  async getBySlug(slug: string): Promise<Blog | undefined> {
    await delay();
    return blogs.find((b) => b.slug === slug);
  },
  async getById(id: string): Promise<Blog | undefined> {
    await delay();
    return blogs.find((b) => b.id === id);
  },
  async create(data: Omit<Blog, 'id' | 'createdAt' | 'updatedAt'>): Promise<Blog> {
    await delay();
    const newB: Blog = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    blogs = [newB, ...blogs];
    return newB;
  },
  async update(id: string, data: Partial<Blog>): Promise<Blog> {
    await delay();
    blogs = blogs.map((b) =>
      b.id === id ? { ...b, ...data, updatedAt: new Date().toISOString() } : b,
    );
    return blogs.find((b) => b.id === id)!;
  },
  async delete(id: string): Promise<void> {
    await delay();
    blogs = blogs.filter((b) => b.id !== id);
  },
};

// ─── Updates ────────────────────────────────────────────────
export const updateService = {
  async getAll(): Promise<Update[]> {
    await delay();
    return [...updates];
  },
  async getPublished(): Promise<Update[]> {
    await delay();
    return updates.filter((u) => u.status === 'published');
  },
  async getBySlug(slug: string): Promise<Update | undefined> {
    await delay();
    return updates.find((u) => u.slug === slug);
  },
  async getById(id: string): Promise<Update | undefined> {
    await delay();
    return updates.find((u) => u.id === id);
  },
  async create(data: Omit<Update, 'id' | 'createdAt' | 'updatedAt'>): Promise<Update> {
    await delay();
    const newU: Update = {
      ...data,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    updates = [newU, ...updates];
    return newU;
  },
  async update(id: string, data: Partial<Update>): Promise<Update> {
    await delay();
    updates = updates.map((u) =>
      u.id === id ? { ...u, ...data, updatedAt: new Date().toISOString() } : u,
    );
    return updates.find((u) => u.id === id)!;
  },
  async delete(id: string): Promise<void> {
    await delay();
    updates = updates.filter((u) => u.id !== id);
  },
};

// ─── Inquiries ──────────────────────────────────────────────
export const inquiryService = {
  async getAll(): Promise<Inquiry[]> {
    await delay();
    return [...inquiries].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  },
  async getById(id: string): Promise<Inquiry | undefined> {
    await delay();
    return inquiries.find((i) => i.id === id);
  },
  async create(data: Omit<Inquiry, 'id' | 'status' | 'notes' | 'createdAt' | 'updatedAt'>): Promise<Inquiry> {
    await delay(600);
    const newI: Inquiry = {
      ...data,
      id: String(Date.now()),
      status: 'new',
      notes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    inquiries = [newI, ...inquiries];
    return newI;
  },
  async updateStatus(id: string, status: Inquiry['status']): Promise<Inquiry> {
    await delay();
    inquiries = inquiries.map((i) =>
      i.id === id ? { ...i, status, updatedAt: new Date().toISOString() } : i,
    );
    return inquiries.find((i) => i.id === id)!;
  },
  async addNote(id: string, content: string): Promise<Inquiry> {
    await delay();
    const note: InquiryNote = {
      id: String(Date.now()),
      content,
      createdBy: 'Admin',
      createdAt: new Date().toISOString(),
    };
    inquiries = inquiries.map((i) =>
      i.id === id
        ? { ...i, notes: [...(i.notes || []), note], updatedAt: new Date().toISOString() }
        : i,
    );
    return inquiries.find((i) => i.id === id)!;
  },
  async delete(id: string): Promise<void> {
    await delay();
    inquiries = inquiries.filter((i) => i.id !== id);
  },
};

// ─── Dashboard Stats ────────────────────────────────────────
export const dashboardService = {
  async getStats() {
    await delay(300);
    return {
      totalBlogs: blogs.length,
      publishedBlogs: blogs.filter((b) => b.status === 'published').length,
      draftBlogs: blogs.filter((b) => b.status === 'draft').length,
      totalUniversities: universities.length,
      totalCourses: courses.length,
      newInquiries: inquiries.filter((i) => i.status === 'new').length,
      totalInquiries: inquiries.length,
    };
  },
  async getInquiryTrend() {
    await delay(300);
    // Mock monthly data for the chart
    return [
      { month: 'Jun', inquiries: 4 },
      { month: 'Jul', inquiries: 7 },
      { month: 'Aug', inquiries: 12 },
      { month: 'Sep', inquiries: 18 },
      { month: 'Oct', inquiries: 23 },
      { month: 'Nov', inquiries: inquiries.length },
    ];
  },
};
