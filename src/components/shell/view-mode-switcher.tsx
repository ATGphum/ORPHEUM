"use client";

import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { ViewMode } from "@/types/enums";

const MODES: { id: ViewMode; label: string }[] = [
  { id: "curate", label: "Curate" },
  { id: "operate", label: "Operate" },
  { id: "simulate", label: "Simulate" },
];

export function ViewModeSwitcher() {
  const viewMode = useStore((s) => s.viewMode);
  const setViewMode = useStore((s) => s.setViewMode);

  return (
    <div className="flex items-center rounded-md border border-ash/30 overflow-hidden">
      {MODES.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setViewMode(mode.id)}
          className={cn(
            "px-3 py-1 text-micro font-mono uppercase tracking-wider transition-colors focus-ring",
            viewMode === mode.id
              ? "bg-ember/10 text-ember"
              : "text-smoke hover:text-frost hover:bg-slate-glass/30",
          )}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
