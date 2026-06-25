import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UIState {
  sidebarOpen: boolean;
  largeFont: boolean;
  loading: boolean;
  searchOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleLargeFont: () => void;
  setLoading: (loading: boolean) => void;
  toggleSearch: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      largeFont: false,
      loading: false,
      searchOpen: false,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleLargeFont: () => set((s) => ({ largeFont: !s.largeFont })),
      setLoading: (loading) => set({ loading }),
      toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
    }),
    { name: "cms-ui", partialize: (s) => ({ largeFont: s.largeFont }) }
  )
);
