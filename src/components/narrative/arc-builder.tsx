"use client";

import { useMemo } from "react";
import { useStore } from "@/store";
import { CHAPTER_ORDER, CHAPTER_LABELS } from "@/types/enums";
import { cn } from "@/lib/utils";

export function ArcBuilder() {
  const scenarioData = useStore((s) => s.scenarioData);

  const chapterData = useMemo(() => {
    if (!scenarioData) return [];

    return CHAPTER_ORDER.map((chapter) => {
      const works = scenarioData.artworks.filter(
        (a) => a.chapterTag === chapter && a.assignedRoomId,
      );
      const avgEnergy =
        works.length > 0
          ? works.reduce((sum, w) => sum + w.energyLevel, 0) / works.length
          : 0;
      const tones = [...new Set(works.flatMap((w) => w.emotionalToneTags))];
      const rooms = [
        ...new Set(works.map((w) => w.assignedRoomId).filter(Boolean)),
      ];

      return {
        chapter,
        label: CHAPTER_LABELS[chapter],
        works,
        avgEnergy,
        tones,
        roomCount: rooms.length,
        workCount: works.length,
      };
    });
  }, [scenarioData]);

  // Target energy curve: Invitation(2) → Drift(2.5) → Escalation(4) → Fracture(5) → Release(2)
  const TARGET_ENERGY = [2, 2.5, 4, 5, 2];

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const totalAssigned = scenarioData.artworks.filter(
    (a) => a.assignedRoomId,
  ).length;

  return (
    <div>
      {/* Arc visualization */}
      <div className="flex items-end gap-1 mb-8 h-48 px-4">
        {chapterData.map((ch, i) => {
          const targetH = TARGET_ENERGY[i] * 20;
          const actualH = ch.avgEnergy * 20;
          const deviation = Math.abs(ch.avgEnergy - TARGET_ENERGY[i]);

          return (
            <div key={ch.chapter} className="flex-1 flex flex-col items-center gap-2">
              {/* Target bar (ghost) */}
              <div className="relative w-full flex flex-col items-center">
                <div
                  className="w-full max-w-16 rounded-t-md bg-ash/20 border border-ash/10"
                  style={{ height: `${targetH}%` }}
                />
                {/* Actual bar (overlay) */}
                <div
                  className={cn(
                    "absolute bottom-0 w-full max-w-12 rounded-t-md transition-all duration-500",
                    deviation < 0.5
                      ? "bg-success/40 border border-success/30"
                      : deviation < 1.5
                        ? "bg-caution/40 border border-caution/30"
                        : "bg-danger/40 border border-danger/30",
                  )}
                  style={{ height: ch.workCount > 0 ? `${actualH}%` : "2px" }}
                />
              </div>

              {/* Label */}
              <div className="text-center">
                <p className="text-micro font-mono text-frost">
                  {ch.label}
                </p>
                <p className="text-micro text-smoke">
                  {ch.workCount} works
                </p>
                {ch.workCount > 0 && (
                  <p className="text-micro font-mono text-smoke">
                    E:{ch.avgEnergy.toFixed(1)}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-8 text-micro text-smoke">
        <span>Ghost bar = target energy / Filled bar = actual energy</span>
        <span className="text-silver">{totalAssigned} works assigned across chapters</span>
      </div>

      {/* Chapter details */}
      <div className="grid grid-cols-5 gap-4">
        {chapterData.map((ch) => (
          <div
            key={ch.chapter}
            className="p-4 rounded-lg border border-ash/20 bg-void/80"
          >
            <h3 className="font-display text-subhead text-frost mb-1">
              {ch.label}
            </h3>
            <p className="text-micro text-smoke mb-3">
              {ch.workCount} works / {ch.roomCount} rooms
            </p>

            {/* Tones */}
            <div className="flex flex-wrap gap-1 mb-3">
              {ch.tones.slice(0, 4).map((tone) => (
                <span
                  key={tone}
                  className="text-micro px-1.5 py-0.5 rounded bg-violet-haze/10 text-violet-haze"
                >
                  {tone}
                </span>
              ))}
            </div>

            {/* Works list */}
            <div className="space-y-1">
              {ch.works.slice(0, 5).map((work) => (
                <div
                  key={work.id}
                  className="text-micro text-silver truncate"
                >
                  <span className="text-smoke mr-1">E{work.energyLevel}</span>
                  {work.title}
                </div>
              ))}
              {ch.works.length > 5 && (
                <p className="text-micro text-smoke">
                  +{ch.works.length - 5} more
                </p>
              )}
              {ch.works.length === 0 && (
                <p className="text-micro text-smoke italic">No works assigned</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
