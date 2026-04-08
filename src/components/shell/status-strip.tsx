"use client";

import { useStore } from "@/store";

export function StatusStrip() {
  const scenarioData = useStore((s) => s.scenarioData);
  const simulationMode = useStore((s) => s.simulationMode);

  if (!scenarioData) return null;

  const issueCount = scenarioData.rooms.reduce(
    (sum, r) => sum + r.issueIds.length,
    0,
  );
  const unresolvedIncidents = scenarioData.incidents.filter(
    (i) => i.triggeredAt && !i.resolved,
  ).length;

  return (
    <div className="flex items-center gap-4 text-micro font-mono text-smoke">
      <span className="flex items-center gap-1.5">
        <span
          className={
            simulationMode === "live"
              ? "w-1.5 h-1.5 rounded-full bg-success animate-pulse"
              : "w-1.5 h-1.5 rounded-full bg-ash"
          }
        />
        {simulationMode.toUpperCase()}
      </span>
      {issueCount > 0 && (
        <span className="text-caution">{issueCount} issues</span>
      )}
      {unresolvedIncidents > 0 && (
        <span className="text-danger">{unresolvedIncidents} active</span>
      )}
    </div>
  );
}
