import type { Room, Artwork, ConstraintCheck } from "@/types/entities";
import { rangesOverlap } from "@/lib/utils";

type Check = (room: Room, artwork: Artwork, existingWorks: Artwork[]) => ConstraintCheck;

// Sum of existing works' floor area in this room
function usedFloorArea(existingWorks: Artwork[]): number {
  return existingWorks.reduce((sum, w) => sum + w.floorAreaRequired, 0);
}
function usedWallSpace(existingWorks: Artwork[]): number {
  return existingWorks.reduce((sum, w) => sum + w.wallSpaceRequired, 0);
}
function usedPower(existingWorks: Artwork[]): number {
  return existingWorks.reduce((sum, w) => sum + w.powerRequiredKw, 0);
}
function usedRigging(existingWorks: Artwork[]): number {
  return existingWorks.reduce((sum, w) => sum + w.riggingRequired, 0);
}

export const checkFloorArea: Check = (room, artwork, existing) => {
  const used = usedFloorArea(existing);
  const available = room.dimensions.areaM2 - used;
  const passed = artwork.floorAreaRequired <= available;
  return {
    name: "Floor Area",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? `${artwork.floorAreaRequired}m² required, ${available.toFixed(1)}m² available`
      : `Blocked: requires ${artwork.floorAreaRequired}m² but only ${available.toFixed(1)}m² remains in ${room.name}`,
    details: { required: artwork.floorAreaRequired, available: Math.round(available * 10) / 10, utilization: Math.round(((used + artwork.floorAreaRequired) / room.dimensions.areaM2) * 100) },
  };
};

export const checkWallSpace: Check = (room, artwork, existing) => {
  const used = usedWallSpace(existing);
  const available = room.wallSpaceM2 - used;
  const passed = artwork.wallSpaceRequired <= available;
  return {
    name: "Wall Space",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? `${artwork.wallSpaceRequired}m² wall needed, ${available.toFixed(1)}m² free`
      : `Blocked: requires ${artwork.wallSpaceRequired}m² wall space but only ${available.toFixed(1)}m² free`,
    details: { required: artwork.wallSpaceRequired, available: Math.round(available * 10) / 10 },
  };
};

export const checkFloorLoad: Check = (room, artwork) => {
  // Simplified: if artwork needs more floor area, check if the room can bear the load
  // We approximate by checking if artwork implies heavy materials
  const artworkWeight = artwork.type === "sculpture" ? 500 : artwork.type === "interactive" ? 200 : 50; // kg estimate
  const loadPerM2 = artwork.floorAreaRequired > 0 ? artworkWeight / artwork.floorAreaRequired : 0;
  const passed = loadPerM2 <= room.floorLoadKgM2;
  return {
    name: "Floor Load",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? `Estimated ${Math.round(loadPerM2)} kg/m² within ${room.floorLoadKgM2} kg/m² limit`
      : `Blocked: estimated load ${Math.round(loadPerM2)} kg/m² exceeds ${room.name}'s ${room.floorLoadKgM2} kg/m² rating`,
    details: { required: Math.round(loadPerM2), available: room.floorLoadKgM2 },
  };
};

export const checkCeilingHeight: Check = (room, artwork) => {
  const passed = artwork.minCeilingHeight <= room.ceilingHeightM;
  return {
    name: "Ceiling Height",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? `${artwork.minCeilingHeight}m needed, ${room.ceilingHeightM}m available`
      : `Blocked: requires ${artwork.minCeilingHeight}m clearance but ${room.name} is ${room.ceilingHeightM}m`,
    details: { required: artwork.minCeilingHeight, available: room.ceilingHeightM },
  };
};

export const checkRigging: Check = (room, artwork, existing) => {
  const used = usedRigging(existing);
  const available = room.riggingPoints - used;
  const passed = artwork.riggingRequired <= available;
  return {
    name: "Rigging Points",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? `${artwork.riggingRequired} points needed, ${available} available`
      : `Blocked: requires ${artwork.riggingRequired} rigging points but only ${available} remain in ${room.name}`,
    details: { required: artwork.riggingRequired, available },
  };
};

export const checkPower: Check = (room, artwork, existing) => {
  const used = usedPower(existing);
  const available = room.availablePowerKw - used;
  const passed = artwork.powerRequiredKw <= available;
  const utilization = Math.round(((used + artwork.powerRequiredKw) / room.availablePowerKw) * 100);
  return {
    name: "Power Capacity",
    passed,
    severity: passed ? (utilization > 80 ? "warning" : "valid") : "blocked",
    message: passed
      ? utilization > 80
        ? `Accepted, but power utilization will reach ${utilization}% — circuit stress risk`
        : `${artwork.powerRequiredKw}kW needed, ${available.toFixed(1)}kW available`
      : `Blocked: requires ${artwork.powerRequiredKw}kW but only ${available.toFixed(1)}kW available`,
    details: { required: artwork.powerRequiredKw, available: Math.round(available * 10) / 10, utilization },
  };
};

export const checkLight: Check = (room, artwork) => {
  const passed = rangesOverlap(room.ambientLightRange, artwork.preferredLightLevel);
  return {
    name: "Light Compatibility",
    passed,
    severity: passed ? "valid" : "warning",
    message: passed
      ? "Light levels compatible"
      : `Warning: ${room.name} ambient light (${room.ambientLightRange.min}-${room.ambientLightRange.max} lux) outside artwork preference (${artwork.preferredLightLevel.min}-${artwork.preferredLightLevel.max} lux)`,
    details: { required: `${artwork.preferredLightLevel.min}-${artwork.preferredLightLevel.max}`, available: `${room.ambientLightRange.min}-${room.ambientLightRange.max}` },
  };
};

export const checkHumidity: Check = (room, artwork) => {
  const passed = rangesOverlap(room.humidityRange, artwork.humidityTolerance);
  return {
    name: "Humidity Compatibility",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? "Humidity ranges compatible"
      : `Blocked: ${room.name} humidity (${room.humidityRange.min}-${room.humidityRange.max}%) outside artwork tolerance (${artwork.humidityTolerance.min}-${artwork.humidityTolerance.max}%)`,
    details: { required: `${artwork.humidityTolerance.min}-${artwork.humidityTolerance.max}%`, available: `${room.humidityRange.min}-${room.humidityRange.max}%` },
  };
};

export const checkTemperature: Check = (room, artwork) => {
  const passed = rangesOverlap(room.temperatureRange, artwork.temperatureTolerance);
  return {
    name: "Temperature Compatibility",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? "Temperature ranges compatible"
      : `Blocked: ${room.name} temperature (${room.temperatureRange.min}-${room.temperatureRange.max}°C) outside artwork tolerance (${artwork.temperatureTolerance.min}-${artwork.temperatureTolerance.max}°C)`,
    details: { required: `${artwork.temperatureTolerance.min}-${artwork.temperatureTolerance.max}°C`, available: `${room.temperatureRange.min}-${room.temperatureRange.max}°C` },
  };
};

export const checkSoundTolerance: Check = (room, artwork, existing) => {
  const maxNoise = Math.max(0, ...existing.map((w) => w.emitsNoiseLevel));
  const passed = artwork.maxNoiseTolerance >= maxNoise;
  const roomIsolation = room.soundIsolation;
  return {
    name: "Sound Tolerance",
    passed,
    severity: passed ? (roomIsolation < 4 && maxNoise > 3 ? "warning" : "valid") : "warning",
    message: passed
      ? roomIsolation < 4 && maxNoise > 3
        ? `Accepted, but low sound isolation (${roomIsolation}/10) with noise level ${maxNoise}/10 — bleed risk to adjacent rooms`
        : "Sound levels compatible"
      : `Warning: existing works emit noise level ${maxNoise}/10, this work tolerates only ${artwork.maxNoiseTolerance}/10`,
    details: { required: artwork.maxNoiseTolerance, available: maxNoise },
  };
};

export const checkScentConflict: Check = (room, artwork, existing) => {
  const totalScent = existing.reduce((sum, w) => sum + w.emitsScentLevel, 0) + artwork.emitsScentLevel;
  const passed = totalScent <= room.scentContainment + 2; // some tolerance
  return {
    name: "Scent Conflict",
    passed,
    severity: passed ? (totalScent > room.scentContainment ? "warning" : "valid") : "warning",
    message: passed
      ? totalScent > room.scentContainment
        ? `Accepted, but nearby scent accumulation (${totalScent}/10) approaches containment limit (${room.scentContainment}/10)`
        : "Scent levels acceptable"
      : `Warning: combined scent level ${totalScent}/10 exceeds containment capacity ${room.scentContainment}/10 — contamination risk`,
    details: { required: totalScent, available: room.scentContainment },
  };
};

export const checkSecurity: Check = (room, artwork) => {
  // Room security is approximated by its evacuation priority (lower = more controlled)
  const roomSecurity = Math.max(1, 6 - room.evacuationPriority); // rough mapping
  const passed = roomSecurity >= artwork.securityLevelNeeded;
  return {
    name: "Security Level",
    passed,
    severity: passed ? "valid" : "warning",
    message: passed
      ? "Security level adequate"
      : `Warning: ${room.name} security level (${roomSecurity}/5) below artwork requirement (${artwork.securityLevelNeeded}/5)`,
    details: { required: artwork.securityLevelNeeded, available: roomSecurity },
  };
};

export const checkSeating: Check = (room, artwork) => {
  const needsSeating = artwork.type === "performance" || artwork.type === "archive" || artwork.runtimeMinutes !== null && artwork.runtimeMinutes > 10;
  if (!needsSeating) {
    return { name: "Seating", passed: true, severity: "valid", message: "No seating required" };
  }
  const passed = room.seatingCapacity >= 10; // minimum meaningful seating
  return {
    name: "Seating",
    passed,
    severity: passed ? (room.seatingCapacity < 20 ? "warning" : "valid") : "warning",
    message: passed
      ? room.seatingCapacity < 20
        ? `Accepted, but only ${room.seatingCapacity} seats — long-dwell visitors may stand`
        : `${room.seatingCapacity} seats available`
      : `Warning: this timed work benefits from seating but ${room.name} has only ${room.seatingCapacity} seats`,
    details: { required: 10, available: room.seatingCapacity },
  };
};

export const checkAccessibility: Check = (room, artwork) => {
  const hasAccessAssets = artwork.accessibilityAssets.length > 0;
  if (!hasAccessAssets) {
    return { name: "Accessibility", passed: true, severity: "valid", message: "No specific accessibility requirements" };
  }
  const passed = room.accessibleEntry;
  return {
    name: "Accessibility",
    passed,
    severity: passed ? "valid" : "warning",
    message: passed
      ? "Room has accessible entry"
      : `Warning: artwork has accessibility assets (${artwork.accessibilityAssets.join(", ")}) but ${room.name} lacks accessible entry`,
    details: { required: "accessible entry", available: room.accessibleEntry ? "yes" : "no" },
  };
};

export const checkProhibitedAdjacency: Check = (room, artwork, existing) => {
  const prohibited = artwork.prohibitedAdjacencies;
  if (prohibited.length === 0) {
    return { name: "Prohibited Adjacency", passed: true, severity: "valid", message: "No adjacency restrictions" };
  }
  const conflicts = existing.filter((w) => prohibited.includes(w.id));
  const passed = conflicts.length === 0;
  return {
    name: "Prohibited Adjacency",
    passed,
    severity: passed ? "valid" : "blocked",
    message: passed
      ? "No prohibited adjacency conflicts in this room"
      : `Blocked: cannot be placed with ${conflicts.map((c) => `"${c.title}"`).join(", ")} in the same room`,
    details: { required: "no prohibited works", available: conflicts.map((c) => c.id).join(", ") },
  };
};

export const checkNarrativeChapter: Check = (room, artwork, existing) => {
  if (existing.length === 0) {
    return { name: "Narrative Chapter", passed: true, severity: "valid", message: "First work in room — chapter set" };
  }
  const chapters = new Set(existing.map((w) => w.chapterTag));
  const sameChapter = chapters.has(artwork.chapterTag);
  return {
    name: "Narrative Chapter",
    passed: true, // Never blocks, only warns
    severity: sameChapter ? "valid" : "warning",
    message: sameChapter
      ? `Matches room's "${artwork.chapterTag}" chapter`
      : `Warning: this work is tagged "${artwork.chapterTag}" but room contains works from chapter(s): ${[...chapters].join(", ")} — may disrupt narrative continuity`,
    details: { required: artwork.chapterTag, available: [...chapters].join(", ") },
  };
};

export const ALL_CHECKS: Check[] = [
  checkFloorArea,
  checkWallSpace,
  checkFloorLoad,
  checkCeilingHeight,
  checkRigging,
  checkPower,
  checkLight,
  checkHumidity,
  checkTemperature,
  checkSoundTolerance,
  checkScentConflict,
  checkSecurity,
  checkSeating,
  checkAccessibility,
  checkProhibitedAdjacency,
  checkNarrativeChapter,
];
