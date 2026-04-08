import type { ScenarioData, Snapshot } from "@/types/scenario";

const STORAGE_KEY = "orpheum-state";
const SNAPSHOTS_KEY = "orpheum-snapshots";

// --- Autosave / Load ---

export function saveToLocalStorage(state: unknown): void {
  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // localStorage full or unavailable — fail silently
  }
}

export function loadFromLocalStorage<T>(): T | null {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    return JSON.parse(serialized) as T;
  } catch {
    return null;
  }
}

export function clearLocalStorage(): void {
  localStorage.removeItem(STORAGE_KEY);
}

// --- Snapshots ---

function getSnapshots(): Snapshot[] {
  try {
    const raw = localStorage.getItem(SNAPSHOTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Snapshot[];
  } catch {
    return [];
  }
}

function setSnapshots(snapshots: Snapshot[]): void {
  try {
    localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(snapshots));
  } catch {
    // fail silently
  }
}

export function saveSnapshot(
  name: string,
  scenarioId: string,
  data: ScenarioData,
): Snapshot {
  const snapshot: Snapshot = {
    id: `snap-${Date.now()}`,
    name,
    timestamp: new Date().toISOString(),
    scenarioId,
    data: structuredClone(data),
  };
  const snapshots = getSnapshots();
  snapshots.push(snapshot);
  setSnapshots(snapshots);
  return snapshot;
}

export function listSnapshots(): Snapshot[] {
  return getSnapshots();
}

export function loadSnapshot(id: string): Snapshot | null {
  const snapshots = getSnapshots();
  return snapshots.find((s) => s.id === id) ?? null;
}

export function deleteSnapshot(id: string): void {
  const snapshots = getSnapshots().filter((s) => s.id !== id);
  setSnapshots(snapshots);
}

// --- Export / Import ---

export function exportStateAsJSON(data: ScenarioData): string {
  return JSON.stringify(data, null, 2);
}

export function importStateFromJSON(json: string): ScenarioData | null {
  try {
    const parsed = JSON.parse(json);
    // Basic structural validation
    if (
      parsed &&
      typeof parsed === "object" &&
      "meta" in parsed &&
      "pavilions" in parsed &&
      "rooms" in parsed &&
      "artworks" in parsed
    ) {
      return parsed as ScenarioData;
    }
    return null;
  } catch {
    return null;
  }
}
