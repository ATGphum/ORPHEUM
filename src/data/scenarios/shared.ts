import type { VisitorCohort, AdjacencyEdge } from "@/types/entities";
import type { Room } from "@/types/entities";

// Shared visitor cohorts used across all scenarios
export const SHARED_COHORTS: VisitorCohort[] = [
  {
    id: "cohort-critics",
    name: "Critics",
    description:
      "Professional art critics seeking signature works, avoiding long queues",
    size: 40,
    preferences: ["transformation", "identity", "body"],
    dwellTimeBias: 0.7,
    accessibilityNeeds: [],
    routeBias: "curated",
    toleranceForQueues: 2,
    sensitivityToNoise: 4,
    spendWeight: 0.5,
    satisfactionWeights: {
      queueLength: 0.3,
      routeCompletion: 0.15,
      comfort: 0.1,
      highInterestWorksSeen: 0.35,
      eventPunctuality: 0.1,
    },
  },
  {
    id: "cohort-families",
    name: "Families",
    description: "Families with children preferring interactive, shorter routes",
    size: 120,
    preferences: ["light", "sound", "nature"],
    dwellTimeBias: 0.5,
    accessibilityNeeds: [],
    routeBias: "shortest",
    toleranceForQueues: 3,
    sensitivityToNoise: 3,
    spendWeight: 1.2,
    satisfactionWeights: {
      queueLength: 0.25,
      routeCompletion: 0.1,
      comfort: 0.25,
      highInterestWorksSeen: 0.2,
      eventPunctuality: 0.2,
    },
  },
  {
    id: "cohort-elders",
    name: "Elder Visitors",
    description:
      "Older visitors preferring seating, lower noise, clearer loops",
    size: 80,
    preferences: ["memory", "silence", "nature"],
    dwellTimeBias: 1.5,
    accessibilityNeeds: ["captions", "audioDescription"],
    routeBias: "accessible",
    toleranceForQueues: 4,
    sensitivityToNoise: 7,
    spendWeight: 0.8,
    satisfactionWeights: {
      queueLength: 0.15,
      routeCompletion: 0.2,
      comfort: 0.35,
      highInterestWorksSeen: 0.15,
      eventPunctuality: 0.15,
    },
  },
  {
    id: "cohort-vip",
    name: "VIP Guests",
    description: "Premiere attendees prioritizing headline performances",
    size: 30,
    preferences: ["ritual", "body", "transformation"],
    dwellTimeBias: 0.8,
    accessibilityNeeds: [],
    routeBias: "curated",
    toleranceForQueues: 1,
    sensitivityToNoise: 3,
    spendWeight: 2.0,
    satisfactionWeights: {
      queueLength: 0.35,
      routeCompletion: 0.1,
      comfort: 0.15,
      highInterestWorksSeen: 0.25,
      eventPunctuality: 0.15,
    },
  },
  {
    id: "cohort-neurodivergent",
    name: "Neurodivergent-Sensitive",
    description: "Visitors avoiding sensory overload, needing quiet escapes",
    size: 50,
    preferences: ["silence", "nature", "memory"],
    dwellTimeBias: 1.0,
    accessibilityNeeds: ["lowStimVersion", "captions"],
    routeBias: "accessible",
    toleranceForQueues: 2,
    sensitivityToNoise: 9,
    spendWeight: 0.7,
    satisfactionWeights: {
      queueLength: 0.2,
      routeCompletion: 0.1,
      comfort: 0.4,
      highInterestWorksSeen: 0.15,
      eventPunctuality: 0.15,
    },
  },
];

// Build adjacency edges from room routeConnections
export function buildAdjacencyEdges(rooms: Room[]): AdjacencyEdge[] {
  const edges: AdjacencyEdge[] = [];
  const seen = new Set<string>();

  for (const room of rooms) {
    for (const connId of room.routeConnections) {
      const key = [room.id, connId].sort().join("|");
      if (seen.has(key)) continue;
      seen.add(key);

      const other = rooms.find((r) => r.id === connId);
      if (!other) continue;

      // Sound bleed factor based on both rooms' sound isolation
      const avgIsolation = (room.soundIsolation + other.soundIsolation) / 2;
      const soundBleed = Math.max(0, 1 - avgIsolation / 10);

      // Scent bleed based on containment
      const avgContainment =
        (room.scentContainment + other.scentContainment) / 2;
      const scentBleed = Math.max(0, 1 - avgContainment / 10);

      edges.push({
        roomA: room.id,
        roomB: connId,
        soundBleedFactor: Math.round(soundBleed * 100) / 100,
        scentBleedFactor: Math.round(scentBleed * 100) / 100,
        traversalTimeMinutes: 2,
        isEvacuationRoute:
          room.evacuationPriority <= 3 || other.evacuationPriority <= 3,
      });
    }
  }

  return edges;
}
