import { create } from "zustand";
import { AppState } from "../types/store";

export const useAppStore = create<AppState>((set) => ({
  isDark: false,
  toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
}));
