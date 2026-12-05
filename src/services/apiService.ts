import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse } from 'axios';
import { API_BASE_URL, API_TIMEOUT, REQUEST_HEADERS } from '../config/apiConfig';

// ─── Axios Instance ─────────────────────────────────────────
const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: REQUEST_HEADERS,
  withCredentials: true, // For HttpOnly cookie support
});

// ─── Request Interceptor ────────────────────────────────────
axiosInstance.interceptors.request.use(
  (config) => {
    // Attach token from sessionStorage if present (fallback to localStorage)
    const token =
      sessionStorage.getItem('auth_token') || localStorage.getItem('auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.data instanceof FormData && config.headers) {
      delete config.headers['Content-Type'];
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ─── Response Interceptor ───────────────────────────────────
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear tokens and redirect to login unless already failing a login attempt
      sessionStorage.removeItem('auth_token');
      sessionStorage.removeItem('auth_user');
      localStorage.removeItem('auth_token');
      const isLoginRequest = error.config?.url?.includes('/auth/login');
      if (!isLoginRequest && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  },
);

// ─── Helper: Extract Error Message ──────────────────────────
export function extractErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected error occurred.'
    );
  }
  if (error instanceof Error) return error.message;
  return 'An unexpected error occurred.';
}

// ─── Generic Request Helpers ────────────────────────────────
async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response: AxiosResponse<T> = await axiosInstance(config);
  return response.data;
}

export const apiService = {
  get: <T>(url: string, params?: Record<string, unknown>) =>
    request<T>({ method: 'GET', url, params }),

  post: <T>(url: string, data?: unknown) =>
    request<T>({ method: 'POST', url, data }),

  put: <T>(url: string, data?: unknown) =>
    request<T>({ method: 'PUT', url, data }),

  patch: <T>(url: string, data?: unknown) =>
    request<T>({ method: 'PATCH', url, data }),

  delete: <T>(url: string) =>
    request<T>({ method: 'DELETE', url }),

  upload: <T>(url: string, formData: FormData) =>
    request<T>({
      method: 'POST',
      url,
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default apiService;
