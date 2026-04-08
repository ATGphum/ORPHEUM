import type { ScenarioData, ScenarioMeta } from "@/types/scenario";

let scenarioCache: Record<string, ScenarioData> = {};

export const SCENARIO_METAS: ScenarioMeta[] = [
  {
    id: "midnight-bloom",
    name: "Midnight Bloom",
    tagline: "A dreamscape in fragrance and light",
    description:
      "Soft projections, scent works, paper installations, and quiet performances",
    colorAccent: "#7C3AED",
    difficulty: "gentle",
  },
  {
    id: "machine-cathedral",
    name: "Machine Cathedral",
    tagline: "Steel, sound, and spectacle",
    description:
      "Brutalist kinetic sculptures, thunderous sound pieces, and heavy rigging",
    colorAccent: "#F97316",
    difficulty: "demanding",
  },
  {
    id: "salt-memory",
    name: "Salt Memory",
    tagline: "Tides of remembrance",
    description:
      "Oral histories, video rooms, salt-sensitive materials, and meditative pacing",
    colorAccent: "#3B82F6",
    difficulty: "moderate",
  },
];

export function getScenario(id: string): ScenarioData | null {
  return scenarioCache[id] ?? null;
}

export async function loadScenarioAsync(
  id: string,
): Promise<ScenarioData | null> {
  if (scenarioCache[id]) return scenarioCache[id];

  try {
    let data: ScenarioData | null = null;

    if (id === "midnight-bloom") {
      const mod = await import("./midnight-bloom");
      data = mod.midnightBloom;
    } else if (id === "machine-cathedral") {
      const mod = await import("./machine-cathedral");
      data = mod.machineCathedral;
    } else if (id === "salt-memory") {
      const mod = await import("./salt-memory");
      data = mod.saltMemory;
    }

    if (data) {
      scenarioCache[id] = data;
    }
    return data;
  } catch {
    return null;
  }
}

export function clearScenarioCache(): void {
  scenarioCache = {};
}
