"use client";

import { useStore } from "@/store";

export function ScenarioSwitcher() {
  const availableScenarios = useStore((s) => s.availableScenarios);
  const activeScenarioId = useStore((s) => s.activeScenarioId);

  if (availableScenarios.length === 0 || !activeScenarioId) return null;

  const active = availableScenarios.find((s) => s.id === activeScenarioId);

  return (
    <div className="px-4 py-2 text-caption text-smoke">
      <span className="font-mono text-micro uppercase tracking-wider">
        Scenario
      </span>
      <p className="text-silver mt-0.5">{active?.name ?? "None"}</p>
    </div>
  );
}
