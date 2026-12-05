import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { API_ENDPOINTS } from "../config/apiConfig";
import apiService, { extractErrorMessage } from "../services/apiService";
import type { User, AuthState } from "../types";

interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

interface MeResponse {
  success: boolean;
  user: User;
}

const ADMIN_ROLES = new Set<User["role"]>(["admin", "editor"]);

function isAdminRole(role?: User["role"]): boolean {
  return Boolean(role && ADMIN_ROLES.has(role));
}

function clearStoredAuth() {
  sessionStorage.removeItem("auth_token");
  sessionStorage.removeItem("auth_user");
  localStorage.removeItem("auth_token");
}

// ─── Context Types ─────────────────────────────────────────
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

// ─── Context ───────────────────────────────────────────────
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ─── Provider ──────────────────────────────────────────────
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(() => {
    const token =
      sessionStorage.getItem("auth_token") ||
      localStorage.getItem("auth_token");
    return {
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: Boolean(token),
    };
  });

  // Verify existing token against backend on mount
  useEffect(() => {
    const token =
      sessionStorage.getItem("auth_token") ||
      localStorage.getItem("auth_token");

    if (!token) {
      return;
    }

    let cancelled = false;

    apiService
      .get<MeResponse>(API_ENDPOINTS.auth.me)
      .then((res) => {
        if (cancelled) return;
        if (res.success && res.user && isAdminRole(res.user.role)) {
          sessionStorage.setItem("auth_token", token);
          sessionStorage.setItem("auth_user", JSON.stringify(res.user));
          setState({
            user: res.user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
        } else {
          clearStoredAuth();
          setState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      })
      .catch(() => {
        if (cancelled) return;
        clearStoredAuth();
        setState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      const response = await apiService.post<LoginResponse>(
        API_ENDPOINTS.auth.login,
        { email, password },
      );

      if (!response.success || !response.token || !response.user) {
        throw new Error(response.message || "Unable to sign in.");
      }

      if (!isAdminRole(response.user.role)) {
        clearStoredAuth();
        throw new Error("Access denied. Admin privileges are required.");
      }

      sessionStorage.setItem("auth_token", response.token);
      sessionStorage.setItem("auth_user", JSON.stringify(response.user));
      setState({
        user: response.user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (error) {
      throw new Error(extractErrorMessage(error));
    }
  };

  const logout = () => {
    const hasToken =
      sessionStorage.getItem("auth_token") ||
      localStorage.getItem("auth_token");
    if (hasToken) {
      void apiService.post(API_ENDPOINTS.auth.logout).catch(() => {});
    }
    clearStoredAuth();
    setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export default AuthContext;
