import type { StateCreator } from "zustand";
import type { Role, ViewMode } from "@/types/enums";
import type { ScoreCategory } from "@/types/entities";
import type { StoreState } from "../index";

export interface UISlice {
  // Role & view
  activeRole: Role;
  viewMode: ViewMode;
  setRole: (role: Role) => void;
  setViewMode: (mode: ViewMode) => void;

  // UI state
  sidebarOpen: boolean;
  commandPaletteOpen: boolean;
  reducedMotion: boolean;
  toggleSidebar: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;

  // Scores (computed and cached here for quick access by UI)
  scores: ScoreCategory[];
  setScores: (scores: ScoreCategory[]) => void;
}

export const createUISlice: StateCreator<StoreState, [], [], UISlice> = (
  set,
) => ({
  activeRole: "executiveDirector",
  viewMode: "curate",
  sidebarOpen: true,
  commandPaletteOpen: false,
  reducedMotion: false,
  scores: [],

  setRole: (role) => set({ activeRole: role }),
  setViewMode: (mode) => set({ viewMode: mode }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setReducedMotion: (reduced) => set({ reducedMotion: reduced }),
  setScores: (scores) => set({ scores }),
});
