import type { Room, Artwork, AdjacencyEdge } from "@/types/entities";

export interface AdjacencyConflict {
  roomA: string;
  roomB: string;
  type: "soundBleed" | "scentBleed" | "narrativeClash" | "prohibitedAdjacency";
  severity: "warning" | "blocked";
  message: string;
  workA: string;
  workB: string;
}

/**
 * Analyzes adjacency conflicts between works assigned to connected rooms.
 */
export function analyzeAdjacencyConflicts(
  rooms: Room[],
  artworks: Artwork[],
  edges: AdjacencyEdge[],
): AdjacencyConflict[] {
  const conflicts: AdjacencyConflict[] = [];
  const artworkMap = new Map(artworks.map((a) => [a.id, a]));

  for (const edge of edges) {
    const roomA = rooms.find((r) => r.id === edge.roomA);
    const roomB = rooms.find((r) => r.id === edge.roomB);
    if (!roomA || !roomB) continue;

    const worksA = roomA.assignedWorkIds
      .map((id) => artworkMap.get(id))
      .filter(Boolean) as Artwork[];
    const worksB = roomB.assignedWorkIds
      .map((id) => artworkMap.get(id))
      .filter(Boolean) as Artwork[];

    for (const wA of worksA) {
      for (const wB of worksB) {
        // Sound bleed check
        if (
          edge.soundBleedFactor > 0.3 &&
          (wA.emitsNoiseLevel > 5 || wB.emitsNoiseLevel > 5)
        ) {
          const louder = wA.emitsNoiseLevel > wB.emitsNoiseLevel ? wA : wB;
          const quieter = louder === wA ? wB : wA;
          if (quieter.maxNoiseTolerance < louder.emitsNoiseLevel * edge.soundBleedFactor) {
            conflicts.push({
              roomA: edge.roomA,
              roomB: edge.roomB,
              type: "soundBleed",
              severity: "warning",
              message: `"${louder.title}" (noise ${louder.emitsNoiseLevel}/10) bleeds into "${quieter.title}" (tolerance ${quieter.maxNoiseTolerance}/10) — bleed factor ${(edge.soundBleedFactor * 100).toFixed(0)}%`,
              workA: wA.id,
              workB: wB.id,
            });
          }
        }

        // Scent bleed check
        if (
          edge.scentBleedFactor > 0.3 &&
          (wA.emitsScentLevel > 3 || wB.emitsScentLevel > 3)
        ) {
          conflicts.push({
            roomA: edge.roomA,
            roomB: edge.roomB,
            type: "scentBleed",
            severity: "warning",
            message: `Scent contamination risk between "${wA.title}" and "${wB.title}" across adjacent rooms — bleed factor ${(edge.scentBleedFactor * 100).toFixed(0)}%`,
            workA: wA.id,
            workB: wB.id,
          });
        }

        // Prohibited adjacency (cross-room)
        if (
          wA.prohibitedAdjacencies.includes(wB.id) ||
          wB.prohibitedAdjacencies.includes(wA.id)
        ) {
          conflicts.push({
            roomA: edge.roomA,
            roomB: edge.roomB,
            type: "prohibitedAdjacency",
            severity: "blocked",
            message: `"${wA.title}" and "${wB.title}" have a prohibited adjacency — they should not be in connected rooms`,
            workA: wA.id,
            workB: wB.id,
          });
        }

        // Narrative clash: high energy diff between adjacent rooms without intentional rupture
        const energyDiff = Math.abs(wA.energyLevel - wB.energyLevel);
        if (energyDiff >= 4 && wA.chapterTag !== "fracture" && wB.chapterTag !== "fracture") {
          conflicts.push({
            roomA: edge.roomA,
            roomB: edge.roomB,
            type: "narrativeClash",
            severity: "warning",
            message: `Abrupt energy shift (${wA.energyLevel}→${wB.energyLevel}) between "${wA.title}" and "${wB.title}" without intentional rupture — may disrupt visitor experience`,
            workA: wA.id,
            workB: wB.id,
          });
        }
      }
    }
  }

  return conflicts;
}
