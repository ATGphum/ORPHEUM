import type {
  ScoreCategory,
  ScoreBreakdownItem,
  Room,
  Artwork,
  Task,
  BudgetItem,
  Incident,
  AdjacencyEdge,
} from "@/types/entities";
import type { ScenarioData } from "@/types/scenario";
import { SCORE_CATEGORY_LABELS, CHAPTER_ORDER, type ScoreCategoryId } from "@/types/enums";

function makeScore(
  id: ScoreCategoryId,
  value: number,
  breakdown: ScoreBreakdownItem[],
  previousValue?: number,
): ScoreCategory {
  return {
    id,
    label: SCORE_CATEGORY_LABELS[id],
    value: Math.max(0, Math.min(100, value)),
    delta: previousValue !== undefined ? value - previousValue : 0,
    breakdown,
  };
}

function computeArtisticCoherence(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  let score = 60; // base

  // Check for prohibited adjacencies
  const assigned = data.artworks.filter((a) => a.assignedRoomId);
  let adjacencyViolations = 0;
  for (const a of assigned) {
    for (const prohibId of a.prohibitedAdjacencies) {
      const other = assigned.find((o) => o.id === prohibId && o.assignedRoomId === a.assignedRoomId);
      if (other) adjacencyViolations++;
    }
  }
  if (adjacencyViolations > 0) {
    score -= adjacencyViolations * 10;
    breakdown.push({ factor: "Adjacency violations", impact: -adjacencyViolations * 10, description: `${adjacencyViolations} prohibited adjacency conflicts` });
  }

  // Check chapter diversity
  const chapters = new Set(assigned.map((a) => a.chapterTag));
  if (chapters.size >= 4) {
    score += 15;
    breakdown.push({ factor: "Chapter coverage", impact: 15, description: "Strong chapter diversity across assigned works" });
  }

  // Check unassigned signature works
  const unassigned = data.artworks.filter((a) => !a.assignedRoomId && a.popularityForecast >= 7);
  if (unassigned.length > 0) {
    score -= unassigned.length * 5;
    breakdown.push({ factor: "Unassigned signatures", impact: -unassigned.length * 5, description: `${unassigned.length} high-popularity works still unassigned` });
  }

  return { value: score, breakdown };
}

function computeNarrativeFlow(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  let score = 50;

  // Check if all 5 chapters are represented
  const assigned = data.artworks.filter((a) => a.assignedRoomId);
  const chapterCounts = new Map<string, number>();
  for (const a of assigned) {
    chapterCounts.set(a.chapterTag, (chapterCounts.get(a.chapterTag) ?? 0) + 1);
  }

  const coveredChapters = CHAPTER_ORDER.filter((c) => chapterCounts.has(c));
  score += coveredChapters.length * 8;
  breakdown.push({ factor: "Chapter coverage", impact: coveredChapters.length * 8, description: `${coveredChapters.length}/5 chapters represented` });

  // Check for tonal monotony
  const tones = assigned.flatMap((a) => a.emotionalToneTags);
  const toneFreq = new Map<string, number>();
  for (const t of tones) toneFreq.set(t, (toneFreq.get(t) ?? 0) + 1);
  const maxFreq = Math.max(...toneFreq.values(), 0);
  if (maxFreq > assigned.length * 0.5) {
    score -= 10;
    breakdown.push({ factor: "Tonal monotony", impact: -10, description: "Over 50% of works share the same emotional tone" });
  }

  return { value: score, breakdown };
}

function computeOperationalReadiness(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  const tasks = data.tasks;
  const completed = tasks.filter((t) => t.status === "completed").length;
  const blocked = tasks.filter((t) => t.status === "blocked").length;
  const total = tasks.length;

  let score = total > 0 ? Math.round((completed / total) * 80) : 50;

  if (blocked > 0) {
    score -= blocked * 5;
    breakdown.push({ factor: "Blocked tasks", impact: -blocked * 5, description: `${blocked} tasks currently blocked` });
  }

  breakdown.push({ factor: "Task completion", impact: score, description: `${completed}/${total} tasks completed` });

  // Staff fatigue
  const fatiguedStaff = data.staff.filter((s) => s.fatigueScore > 70).length;
  if (fatiguedStaff > 0) {
    score -= fatiguedStaff * 3;
    breakdown.push({ factor: "Staff fatigue", impact: -fatiguedStaff * 3, description: `${fatiguedStaff} staff members with high fatigue` });
  }

  return { value: score, breakdown };
}

function computeBudgetHealth(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  const items = data.budgetItems;
  const totalPlanned = items.reduce((s, i) => s + i.planned, 0);
  const totalActual = items.reduce((s, i) => s + i.actual, 0);
  const overruns = items.filter((i) => i.actual > i.planned);
  const contingency = items.find((i) => i.category === "contingency");

  let score = 70;

  if (totalActual > totalPlanned) {
    const overrunPct = ((totalActual - totalPlanned) / totalPlanned) * 100;
    score -= Math.round(overrunPct);
    breakdown.push({ factor: "Budget overrun", impact: -Math.round(overrunPct), description: `${overrunPct.toFixed(1)}% over budget` });
  }

  if (overruns.length > 0) {
    breakdown.push({ factor: "Line item overruns", impact: -overruns.length * 3, description: `${overruns.length} items over budget` });
    score -= overruns.length * 3;
  }

  if (contingency && contingency.planned > 0) {
    const remaining = contingency.planned - contingency.actual;
    const remainingPct = (remaining / contingency.planned) * 100;
    if (remainingPct < 20) {
      score -= 15;
      breakdown.push({ factor: "Contingency depleted", impact: -15, description: `Only ${remainingPct.toFixed(0)}% contingency remaining` });
    }
  }

  return { value: score, breakdown };
}

function computeAccessibility(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  let score = 60;

  const accessibleRooms = data.rooms.filter((r) => r.accessibleEntry);
  const pct = (accessibleRooms.length / data.rooms.length) * 100;
  score = Math.round(pct * 0.5) + 20;
  breakdown.push({ factor: "Accessible rooms", impact: 0, description: `${accessibleRooms.length}/${data.rooms.length} rooms accessible (${pct.toFixed(0)}%)` });

  const artworksWithAssets = data.artworks.filter((a) => a.accessibilityAssets.length > 0);
  if (artworksWithAssets.length < data.artworks.length * 0.3) {
    score -= 10;
    breakdown.push({ factor: "Accessibility assets", impact: -10, description: "Less than 30% of works have accessibility assets" });
  }

  return { value: score, breakdown };
}

function computeSafetyCompliance(data: ScenarioData): { value: number; breakdown: ScoreBreakdownItem[] } {
  const breakdown: ScoreBreakdownItem[] = [];
  let score = 75;

  const maintenanceRooms = data.rooms.filter((r) => r.currentCondition === "maintenance");
  if (maintenanceRooms.length > 0) {
    score -= maintenanceRooms.length * 8;
    breakdown.push({ factor: "Maintenance rooms", impact: -maintenanceRooms.length * 8, description: `${maintenanceRooms.length} rooms under maintenance` });
  }

  const activeIncidents = data.incidents.filter((i) => i.triggeredAt && !i.resolved);
  if (activeIncidents.length > 0) {
    score -= activeIncidents.length * 5;
    breakdown.push({ factor: "Active incidents", impact: -activeIncidents.length * 5, description: `${activeIncidents.length} unresolved incidents` });
  }

  return { value: score, breakdown };
}

function simpleScore(value: number): { value: number; breakdown: ScoreBreakdownItem[] } {
  return { value, breakdown: [{ factor: "Base score", impact: value, description: "Default calculation" }] };
}

export function computeAllScores(data: ScenarioData, previousScores?: ScoreCategory[]): ScoreCategory[] {
  const prevMap = new Map(previousScores?.map((s) => [s.id, s.value]));

  const ac = computeArtisticCoherence(data);
  const nf = computeNarrativeFlow(data);
  const or = computeOperationalReadiness(data);
  const bh = computeBudgetHealth(data);
  const aq = computeAccessibility(data);
  const sc = computeSafetyCompliance(data);
  const vs = simpleScore(55); // visitor satisfaction computed properly in simulation
  const ci = simpleScore(65); // conservation integrity
  const onp = simpleScore(50); // opening night prestige

  return [
    makeScore("artisticCoherence", ac.value, ac.breakdown, prevMap.get("artisticCoherence")),
    makeScore("narrativeFlow", nf.value, nf.breakdown, prevMap.get("narrativeFlow")),
    makeScore("visitorSatisfaction", vs.value, vs.breakdown, prevMap.get("visitorSatisfaction")),
    makeScore("accessibilityQuality", aq.value, aq.breakdown, prevMap.get("accessibilityQuality")),
    makeScore("operationalReadiness", or.value, or.breakdown, prevMap.get("operationalReadiness")),
    makeScore("budgetHealth", bh.value, bh.breakdown, prevMap.get("budgetHealth")),
    makeScore("safetyCompliance", sc.value, sc.breakdown, prevMap.get("safetyCompliance")),
    makeScore("conservationIntegrity", ci.value, ci.breakdown, prevMap.get("conservationIntegrity")),
    makeScore("openingNightPrestige", onp.value, onp.breakdown, prevMap.get("openingNightPrestige")),
  ];
}
