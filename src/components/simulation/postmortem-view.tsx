"use client";

import { useStore } from "@/store";
import { SCORE_CATEGORY_LABELS } from "@/types/enums";
import { cn } from "@/lib/utils";

export function PostmortemView() {
  const scores = useStore((s) => s.scores);
  const scenarioData = useStore((s) => s.scenarioData);
  const incidentLog = useStore((s) => s.incidentLog);

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const avgScore = scores.length > 0
    ? Math.round(scores.reduce((s, sc) => s + sc.value, 0) / scores.length)
    : 0;

  const resolvedIncidents = scenarioData.incidents.filter((i) => i.resolved);
  const grade =
    avgScore >= 80 ? "A" :
    avgScore >= 65 ? "B" :
    avgScore >= 50 ? "C" :
    avgScore >= 35 ? "D" : "F";

  return (
    <div>
      {/* Overall grade */}
      <div className="flex items-center gap-8 mb-8 p-6 rounded-lg border border-ash/20 bg-void/80">
        <div className="text-center">
          <p className="font-display text-hero text-frost">{grade}</p>
          <p className="text-caption text-smoke">Overall Grade</p>
        </div>
        <div className="flex-1">
          <p className="text-display font-mono text-frost">{avgScore}/100</p>
          <p className="text-body text-silver mt-1">
            Average across {scores.length} categories
          </p>
          <p className="text-caption text-smoke mt-2">
            {resolvedIncidents.length} incidents handled / {incidentLog.length} total triggered
          </p>
        </div>
      </div>

      {/* Score breakdown */}
      <h2 className="font-display text-heading text-frost mb-4">Score Breakdown</h2>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {scores.map((score) => (
          <div
            key={score.id}
            className="p-4 rounded-lg border border-ash/20 bg-void/80"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-caption text-smoke">
                {SCORE_CATEGORY_LABELS[score.id]}
              </span>
              <span
                className={cn(
                  "font-mono text-heading",
                  score.value >= 70 ? "text-success" :
                  score.value >= 40 ? "text-caution" : "text-danger",
                )}
              >
                {Math.round(score.value)}
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-ash/20 overflow-hidden">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  score.value >= 70 ? "bg-success" :
                  score.value >= 40 ? "bg-caution" : "bg-danger",
                )}
                style={{ width: `${score.value}%` }}
              />
            </div>
            {/* Breakdown items */}
            {score.breakdown.length > 0 && (
              <div className="mt-2 space-y-0.5">
                {score.breakdown.slice(0, 3).map((item, i) => (
                  <p key={i} className="text-micro text-smoke">
                    <span className={item.impact >= 0 ? "text-success" : "text-danger"}>
                      {item.impact >= 0 ? "+" : ""}{item.impact}
                    </span>
                    {" "}{item.description}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Incident History */}
      <h2 className="font-display text-heading text-frost mb-4">Incident History</h2>
      {resolvedIncidents.length === 0 ? (
        <p className="text-body text-smoke">No incidents resolved. Run the simulation to generate a postmortem.</p>
      ) : (
        <div className="space-y-3">
          {resolvedIncidents.map((incident) => {
            const chosenOption = incident.options.find((o) => o.id === incident.chosenOptionId);
            return (
              <div
                key={incident.id}
                className="p-4 rounded-lg border border-ash/20 bg-void/80"
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-subhead text-frost">{incident.title}</h4>
                  <span className="text-micro font-mono text-smoke">{incident.severity}</span>
                </div>
                <p className="text-caption text-silver mb-2">{incident.description}</p>
                {chosenOption && (
                  <div className="p-2 rounded-md bg-slate-glass/20 border border-ash/10">
                    <p className="text-caption text-ember">Decision: {chosenOption.label}</p>
                    <p className="text-micro text-smoke">{chosenOption.description}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
