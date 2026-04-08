import type { StateCreator } from "zustand";
import type { ScenarioData, ScenarioMeta } from "@/types/scenario";
import type {
  Room,
  Artwork,
  EventActivation,
  Task,
  BudgetItem,
  Incident,
  Staff,
} from "@/types/entities";
import type { StoreState } from "../index";

export interface ScenarioSlice {
  // State
  activeScenarioId: string | null;
  scenarioData: ScenarioData | null;
  availableScenarios: ScenarioMeta[];

  // Scenario lifecycle
  loadScenario: (data: ScenarioData) => void;
  resetScenario: (seedData: ScenarioData) => void;

  // Room mutations
  assignWorkToRoom: (workId: string, roomId: string) => void;
  unassignWork: (workId: string) => void;

  // Artwork mutations
  updateArtwork: (id: string, updates: Partial<Artwork>) => void;

  // Event mutations
  updateEvent: (id: string, updates: Partial<EventActivation>) => void;
  addEvent: (event: EventActivation) => void;
  removeEvent: (id: string) => void;

  // Task mutations
  updateTask: (id: string, updates: Partial<Task>) => void;

  // Budget mutations
  updateBudgetItem: (id: string, updates: Partial<BudgetItem>) => void;

  // Staff mutations
  updateStaff: (id: string, updates: Partial<Staff>) => void;

  // Incident mutations
  resolveIncident: (incidentId: string, chosenOptionId: string) => void;
  triggerIncident: (incidentId: string, triggeredAt: string) => void;

  // Room mutations
  updateRoom: (id: string, updates: Partial<Room>) => void;
}

export const createScenarioSlice: StateCreator<
  StoreState,
  [],
  [],
  ScenarioSlice
> = (set) => ({
  activeScenarioId: null,
  scenarioData: null,
  availableScenarios: [],

  loadScenario: (data) =>
    set({
      activeScenarioId: data.meta.id,
      scenarioData: structuredClone(data),
    }),

  resetScenario: (seedData) =>
    set({
      scenarioData: structuredClone(seedData),
    }),

  assignWorkToRoom: (workId, roomId) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);

      // Remove from previous room
      const artwork = data.artworks.find((a) => a.id === workId);
      if (!artwork) return state;

      if (artwork.assignedRoomId) {
        const prevRoom = data.rooms.find(
          (r) => r.id === artwork.assignedRoomId,
        );
        if (prevRoom) {
          prevRoom.assignedWorkIds = prevRoom.assignedWorkIds.filter(
            (id) => id !== workId,
          );
        }
      }

      // Assign to new room
      artwork.assignedRoomId = roomId;
      artwork.status = "assigned";
      const newRoom = data.rooms.find((r) => r.id === roomId);
      if (newRoom && !newRoom.assignedWorkIds.includes(workId)) {
        newRoom.assignedWorkIds.push(workId);
      }

      return { scenarioData: data };
    }),

  unassignWork: (workId) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);

      const artwork = data.artworks.find((a) => a.id === workId);
      if (!artwork) return state;

      if (artwork.assignedRoomId) {
        const room = data.rooms.find((r) => r.id === artwork.assignedRoomId);
        if (room) {
          room.assignedWorkIds = room.assignedWorkIds.filter(
            (id) => id !== workId,
          );
        }
      }

      artwork.assignedRoomId = null;
      artwork.status = "unassigned";

      return { scenarioData: data };
    }),

  updateArtwork: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.artworks.findIndex((a) => a.id === id);
      if (idx === -1) return state;
      data.artworks[idx] = { ...data.artworks[idx], ...updates };
      return { scenarioData: data };
    }),

  updateEvent: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.events.findIndex((e) => e.id === id);
      if (idx === -1) return state;
      data.events[idx] = { ...data.events[idx], ...updates };
      return { scenarioData: data };
    }),

  addEvent: (event) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      data.events.push(event);
      return { scenarioData: data };
    }),

  removeEvent: (id) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      data.events = data.events.filter((e) => e.id !== id);
      return { scenarioData: data };
    }),

  updateTask: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.tasks.findIndex((t) => t.id === id);
      if (idx === -1) return state;
      data.tasks[idx] = { ...data.tasks[idx], ...updates };
      return { scenarioData: data };
    }),

  updateBudgetItem: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.budgetItems.findIndex((b) => b.id === id);
      if (idx === -1) return state;
      data.budgetItems[idx] = { ...data.budgetItems[idx], ...updates };
      return { scenarioData: data };
    }),

  updateStaff: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.staff.findIndex((s) => s.id === id);
      if (idx === -1) return state;
      data.staff[idx] = { ...data.staff[idx], ...updates };
      return { scenarioData: data };
    }),

  resolveIncident: (incidentId, chosenOptionId) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const incident = data.incidents.find((i) => i.id === incidentId);
      if (!incident) return state;
      incident.resolved = true;
      incident.chosenOptionId = chosenOptionId;
      return { scenarioData: data };
    }),

  triggerIncident: (incidentId, triggeredAt) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const incident = data.incidents.find((i) => i.id === incidentId);
      if (!incident) return state;
      incident.triggeredAt = triggeredAt;
      return { scenarioData: data };
    }),

  updateRoom: (id, updates) =>
    set((state) => {
      if (!state.scenarioData) return state;
      const data = structuredClone(state.scenarioData);
      const idx = data.rooms.findIndex((r) => r.id === id);
      if (idx === -1) return state;
      data.rooms[idx] = { ...data.rooms[idx], ...updates };
      return { scenarioData: data };
    }),
});
