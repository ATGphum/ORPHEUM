import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  createScenarioSlice,
  type ScenarioSlice,
} from "./slices/scenario-slice";
import { createUISlice, type UISlice } from "./slices/ui-slice";
import {
  createSimulationSlice,
  type SimulationSlice,
} from "./slices/simulation-slice";
import { saveToLocalStorage, loadFromLocalStorage } from "./persistence";

export type StoreState = ScenarioSlice & UISlice & SimulationSlice;

// Debounced autosave
let saveTimeout: ReturnType<typeof setTimeout> | null = null;
const AUTOSAVE_DEBOUNCE_MS = 1000;

export const useStore = create<StoreState>()(
  devtools(
    (...args) => ({
      ...createScenarioSlice(...args),
      ...createUISlice(...args),
      ...createSimulationSlice(...args),
    }),
    { name: "orpheum-store" },
  ),
);

// Autosave subscription — saves scenario data + UI prefs to localStorage
useStore.subscribe((state) => {
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    const toSave = {
      activeScenarioId: state.activeScenarioId,
      scenarioData: state.scenarioData,
      activeRole: state.activeRole,
      viewMode: state.viewMode,
      reducedMotion: state.reducedMotion,
      sidebarOpen: state.sidebarOpen,
    };
    saveToLocalStorage(toSave);
  }, AUTOSAVE_DEBOUNCE_MS);
});

// Hydrate from localStorage on init (client-side only)
export function hydrateStore(): void {
  const saved = loadFromLocalStorage<{
    activeScenarioId?: string;
    scenarioData?: StoreState["scenarioData"];
    activeRole?: StoreState["activeRole"];
    viewMode?: StoreState["viewMode"];
    reducedMotion?: boolean;
    sidebarOpen?: boolean;
  }>();

  if (saved) {
    useStore.setState({
      ...(saved.activeScenarioId && {
        activeScenarioId: saved.activeScenarioId,
      }),
      ...(saved.scenarioData && { scenarioData: saved.scenarioData }),
      ...(saved.activeRole && { activeRole: saved.activeRole }),
      ...(saved.viewMode && { viewMode: saved.viewMode }),
      ...(saved.reducedMotion !== undefined && {
        reducedMotion: saved.reducedMotion,
      }),
      ...(saved.sidebarOpen !== undefined && { sidebarOpen: saved.sidebarOpen }),
    });
  }
}
