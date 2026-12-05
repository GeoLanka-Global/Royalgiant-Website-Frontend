// ============================================================
// API Configuration
// Georgia Education Agency – Centralized API Config
// ============================================================

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ;

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
    changePassword: '/auth/change-password',
  },

  dashboard: '/admin/dashboard',

  blogs: {
    list: '/blogs',
    create: '/blogs',
    update: (id: string) => `/blogs/${id}`,
    delete: (id: string) => `/blogs/${id}`,
    bySlug: (slug: string) => `/blogs/slug/${slug}`,
  },

  updates: {
    list: '/updates',
    create: '/updates',
    update: (id: string) => `/updates/${id}`,
    delete: (id: string) => `/updates/${id}`,
  },

  programs: {
    list: '/programs',
    byId: (id: string) => `/programs/${id}`,
    create: '/programs',
    update: (id: string) => `/programs/${id}`,
    delete: (id: number | string) => `/programs/${id}`,
  },

  universities: {
    list: '/universities',
    create: '/universities',
    update: (id: string) => `/universities/${id}`,
    delete: (id: string) => `/universities/${id}`,
    bySlug: (slug: string) => `/universities/slug/${slug}`,
  },

  courses: {
    list: '/courses',
    byId: (id: string) => `/courses/${id}`,
    create: '/courses',
    update: (id: string) => `/courses/${id}`,
    delete: (id: number | string) => `/courses/${id}`,
    bySlug: (slug: string) => `/courses/slug/${slug}`,
    fees: {
      list: (courseId: string) => `/courses/${courseId}/fees`,
      create: (courseId: string) => `/courses/${courseId}/fees`,
      update: (courseId: string, feeId: string) => `/courses/${courseId}/fees/${feeId}`,
      delete: (courseId: string, feeId: string) => `/courses/${courseId}/fees/${feeId}`,
    },
  },

  inquiries: {
    list: '/inquiries',
    create: '/inquiries',
    update: (id: string) => `/inquiries/${id}`,
    delete: (id: string) => `/inquiries/${id}`,
    addNote: (id: string) => `/inquiries/${id}/notes`,
  },

  settings: '/settings',
  upload: '/upload',
};

export const API_TIMEOUT = 15000; // 15 seconds

export const REQUEST_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};
