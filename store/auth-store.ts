import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isAuthenticated: boolean;
  user: { username: string; role: string } | null;
  rememberMe: boolean;
  login: (username: string, password: string, remember: boolean) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      rememberMe: false,
      login: (username, password, remember) => {
        if (username === "admin" && password === "admin123") {
          set({
            isAuthenticated: true,
            user: { username, role: "admin" },
            rememberMe: remember,
          });
          return true;
        }
        if (username === "editor" && password === "editor123") {
          set({
            isAuthenticated: true,
            user: { username, role: "editor" },
            rememberMe: remember,
          });
          return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false, user: null, rememberMe: false }),
    }),
    { name: "cms-auth" }
  )
);
