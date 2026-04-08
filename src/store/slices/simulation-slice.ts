import type { StateCreator } from "zustand";
import type { SimulationMode, SimulationSpeed } from "@/types/enums";
import type { StoreState } from "../index";

export interface SimulationSlice {
  simulationMode: SimulationMode;
  simulationSpeed: SimulationSpeed;
  simulationTime: string | null; // ISO datetime of current sim time
  simulationTick: number;
  activeIncidentIds: string[]; // currently triggered, unresolved
  incidentLog: string[]; // all triggered incident IDs in order

  setSimulationMode: (mode: SimulationMode) => void;
  setSimulationSpeed: (speed: SimulationSpeed) => void;
  setSimulationTime: (time: string) => void;
  incrementTick: () => void;
  addActiveIncident: (id: string) => void;
  removeActiveIncident: (id: string) => void;
  resetSimulation: () => void;
}

const INITIAL_SIM_STATE = {
  simulationMode: "planning" as SimulationMode,
  simulationSpeed: "paused" as SimulationSpeed,
  simulationTime: null,
  simulationTick: 0,
  activeIncidentIds: [],
  incidentLog: [],
};

export const createSimulationSlice: StateCreator<
  StoreState,
  [],
  [],
  SimulationSlice
> = (set) => ({
  ...INITIAL_SIM_STATE,

  setSimulationMode: (mode) => set({ simulationMode: mode }),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),
  setSimulationTime: (time) => set({ simulationTime: time }),
  incrementTick: () => set((s) => ({ simulationTick: s.simulationTick + 1 })),
  addActiveIncident: (id) =>
    set((s) => ({
      activeIncidentIds: [...s.activeIncidentIds, id],
      incidentLog: [...s.incidentLog, id],
    })),
  removeActiveIncident: (id) =>
    set((s) => ({
      activeIncidentIds: s.activeIncidentIds.filter((i) => i !== id),
    })),
  resetSimulation: () => set(INITIAL_SIM_STATE),
});
