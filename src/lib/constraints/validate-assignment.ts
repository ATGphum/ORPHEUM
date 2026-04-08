import type { Room, Artwork, ValidationResult } from "@/types/entities";
import { ALL_CHECKS } from "./checks";

/**
 * Validates whether an artwork can be assigned to a room.
 * Returns a ValidationResult with overall severity and per-check details.
 *
 * @param room - Target room
 * @param artwork - Artwork to assign
 * @param existingWorks - Works already assigned to this room (excluding the artwork being checked)
 */
export function validateAssignment(
  room: Room,
  artwork: Artwork,
  existingWorks: Artwork[],
): ValidationResult {
  const checks = ALL_CHECKS.map((check) => check(room, artwork, existingWorks));

  const hasBlocked = checks.some((c) => c.severity === "blocked");
  const hasWarning = checks.some((c) => c.severity === "warning");

  return {
    severity: hasBlocked ? "blocked" : hasWarning ? "warning" : "valid",
    checks,
  };
}
