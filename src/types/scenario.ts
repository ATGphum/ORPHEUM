// ============================================
// ORPHEUM — Scenario Aggregate Types
// ============================================

import type {
  Pavilion,
  Room,
  Artwork,
  Artist,
  EventActivation,
  Staff,
  Task,
  BudgetItem,
  VisitorCohort,
  Incident,
  AdjacencyEdge,
} from "./entities";

export interface ScenarioMeta {
  id: string;
  name: string;
  tagline: string;
  description: string;
  colorAccent: string; // hex color for scenario theming
  difficulty: "gentle" | "moderate" | "demanding";
}

export interface ScenarioData {
  meta: ScenarioMeta;
  pavilions: Pavilion[];
  rooms: Room[];
  artworks: Artwork[];
  artists: Artist[];
  events: EventActivation[];
  staff: Staff[];
  tasks: Task[];
  budgetItems: BudgetItem[];
  visitorCohorts: VisitorCohort[];
  incidents: Incident[];
  adjacencyEdges: AdjacencyEdge[];
}

export interface Snapshot {
  id: string;
  name: string;
  timestamp: string; // ISO datetime
  scenarioId: string;
  data: ScenarioData;
}
