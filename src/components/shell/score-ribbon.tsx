"use client";

import { useStore } from "@/store";
import { ROLE_CONFIG, SCORE_CATEGORY_LABELS } from "@/types/enums";
import { cn } from "@/lib/utils";

export function ScoreRibbon() {
  const scores = useStore((s) => s.scores);
  const activeRole = useStore((s) => s.activeRole);
  const pinnedScores = ROLE_CONFIG[activeRole].pinnedScores;

  if (scores.length === 0) return null;

  // Show pinned scores first, then others
  const pinned = scores.filter((s) => pinnedScores.includes(s.id));
  const others = scores.filter((s) => !pinnedScores.includes(s.id));
  const ordered = [...pinned, ...others];

  return (
    <div className="flex items-center gap-1 overflow-x-auto py-2 px-4 border-b border-ash/20 bg-void/50">
      {ordered.map((score) => {
        const isPinned = pinnedScores.includes(score.id);
        return (
          <div
            key={score.id}
            className={cn(
              "flex items-center gap-2 px-3 py-1 rounded-md shrink-0",
              isPinned
                ? "border border-ash/30 bg-slate-glass/30"
                : "opacity-60",
            )}
          >
            <span className="text-micro text-smoke truncate max-w-24">
              {SCORE_CATEGORY_LABELS[score.id]}
            </span>
            <span
              className={cn(
                "font-mono text-caption font-semibold",
                score.value >= 70
                  ? "text-success"
                  : score.value >= 40
                    ? "text-caution"
                    : "text-danger",
              )}
            >
              {Math.round(score.value)}
            </span>
            {score.delta !== 0 && (
              <span
                className={cn(
                  "text-micro font-mono",
                  score.delta > 0 ? "text-success" : "text-danger",
                )}
              >
                {score.delta > 0 ? "+" : ""}
                {Math.round(score.delta)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
