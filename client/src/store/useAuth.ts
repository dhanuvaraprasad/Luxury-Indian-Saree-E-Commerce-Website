import { create } from "zustand";
import { persist } from "zustand/middleware";
import { api } from "@/lib/api";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
  phone?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setSession: (user: User, token: string) => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      loading: false,
      setSession: (user, token) => {
        localStorage.setItem("vasara-token", token);
        set({ user, token });
      },
      login: async (email, password) => {
        set({ loading: true });
        try {
          const { data } = await api.post("/auth/login", { email, password });
          localStorage.setItem("vasara-token", data.token);
          set({ user: data.user, token: data.token, loading: false });
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },
      register: async (name, email, password) => {
        set({ loading: true });
        try {
          const { data } = await api.post("/auth/register", { name, email, password });
          localStorage.setItem("vasara-token", data.token);
          set({ user: data.user, token: data.token, loading: false });
        } catch (error) {
          set({ loading: false });
          throw error;
        }
      },
      logout: () => {
        localStorage.removeItem("vasara-token");
        set({ user: null, token: null });
      },
    }),
    {
      name: "vasara-auth",
      partialize: (s) => ({ user: s.user, token: s.token }),
    },
  ),
);
