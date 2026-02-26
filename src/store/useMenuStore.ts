import { DEFAULT_URL } from "@/src/constants";
import { fetchMenu } from "@/src/services/menuApi";
import type { MenuItem } from "@/src/types/menu";
import { create } from "zustand";

type MenuStore = {
  menuItems: MenuItem[];
  isMenuOpen: boolean;
  currentUrl: string;
  loading: boolean;
  error: string | null;

  setCurrentUrl: (url: string) => void;
  toggleMenu: () => void;
  closeMenu: () => void;
  loadMenu: () => Promise<void>;
};

export const useMenuStore = create<MenuStore>((set, get) => ({
  menuItems: [],
  isMenuOpen: false,
  currentUrl: DEFAULT_URL,
  loading: false,
  error: null,

  setCurrentUrl: (url: string) => set({ currentUrl: url }),

  toggleMenu: () => set((s) => ({ isMenuOpen: !s.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),

  loadMenu: async () => {
    if (get().loading) return;
    set({ loading: true, error: null });
    try {
      const items = await fetchMenu();
      set({ menuItems: items, loading: false });
    } catch {
      set({ error: "Failed to load menu.", loading: false });
    }
  },
}));
