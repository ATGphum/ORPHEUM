"use client";

import { useCallback, useEffect, useRef } from "react";
import { useStore } from "@/store";
import type { Incident } from "@/types/entities";
import { cn } from "@/lib/utils";

export function LiveControl() {
  const scenarioData = useStore((s) => s.scenarioData);
  const simulationMode = useStore((s) => s.simulationMode);
  const simulationSpeed = useStore((s) => s.simulationSpeed);
  const simulationTick = useStore((s) => s.simulationTick);
  const activeIncidentIds = useStore((s) => s.activeIncidentIds);
  const incidentLog = useStore((s) => s.incidentLog);
  const setSimulationMode = useStore((s) => s.setSimulationMode);
  const setSimulationSpeed = useStore((s) => s.setSimulationSpeed);
  const incrementTick = useStore((s) => s.incrementTick);
  const addActiveIncident = useStore((s) => s.addActiveIncident);
  const resolveIncident = useStore((s) => s.resolveIncident);
  const removeActiveIncident = useStore((s) => s.removeActiveIncident);
  const resetSimulation = useStore((s) => s.resetSimulation);

  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const tick = useCallback(() => {
    if (!scenarioData) return;
    incrementTick();

    // Check for incidents to trigger
    const untriggered = scenarioData.incidents.filter(
      (i) => !i.triggeredAt && !i.resolved,
    );
    // Simple trigger: trigger one incident every 5 ticks
    if (simulationTick > 0 && simulationTick % 5 === 0 && untriggered.length > 0) {
      const incident = untriggered[Math.floor(simulationTick / 5) % untriggered.length];
      if (incident && !activeIncidentIds.includes(incident.id)) {
        addActiveIncident(incident.id);
      }
    }
  }, [scenarioData, simulationTick, activeIncidentIds, incrementTick, addActiveIncident]);

  useEffect(() => {
    if (simulationMode === "live" && simulationSpeed !== "paused") {
      const interval = simulationSpeed === "4x" ? 500 : 2000;
      tickRef.current = setInterval(tick, interval);
      return () => {
        if (tickRef.current) clearInterval(tickRef.current);
      };
    } else {
      if (tickRef.current) clearInterval(tickRef.current);
    }
  }, [simulationMode, simulationSpeed, tick]);

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const activeIncidents = activeIncidentIds
    .map((id) => scenarioData.incidents.find((i) => i.id === id))
    .filter(Boolean) as Incident[];

  function handleResolve(incidentId: string, optionId: string) {
    resolveIncident(incidentId, optionId);
    removeActiveIncident(incidentId);
  }

  return (
    <div>
      {/* Mode controls */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex rounded-md border border-ash/30 overflow-hidden">
          {(["planning", "preview", "live"] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setSimulationMode(mode);
                if (mode !== "live") setSimulationSpeed("paused");
              }}
              className={cn(
                "px-4 py-2 text-caption font-mono uppercase transition-colors",
                simulationMode === mode
                  ? mode === "live"
                    ? "bg-danger/10 text-danger"
                    : "bg-ember/10 text-ember"
                  : "text-smoke hover:text-frost",
              )}
            >
              {mode}
            </button>
          ))}
        </div>

        {simulationMode === "live" && (
          <div className="flex rounded-md border border-ash/30 overflow-hidden">
            {(["paused", "1x", "4x"] as const).map((speed) => (
              <button
                key={speed}
                onClick={() => setSimulationSpeed(speed)}
                className={cn(
                  "px-3 py-2 text-caption font-mono transition-colors",
                  simulationSpeed === speed
                    ? "bg-ember/10 text-ember"
                    : "text-smoke hover:text-frost",
                )}
              >
                {speed}
              </button>
            ))}
          </div>
        )}

        <span className="font-mono text-caption text-smoke">
          Tick: {simulationTick}
        </span>

        {simulationMode === "live" && (
          <button
            onClick={resetSimulation}
            className="px-3 py-1.5 rounded-md border border-ash text-caption text-smoke hover:text-frost transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {/* Active incidents */}
      {activeIncidents.length > 0 && (
        <div className="mb-6">
          <h3 className="text-micro text-danger font-mono uppercase tracking-wider mb-3">
            Active Incidents ({activeIncidents.length})
          </h3>
          <div className="space-y-3">
            {activeIncidents.map((incident) => (
              <div
                key={incident.id}
                className="p-4 rounded-lg border border-danger/30 bg-danger/5"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-subhead text-frost">{incident.title}</h4>
                  <span
                    className={cn(
                      "text-micro font-mono px-2 py-0.5 rounded",
                      incident.severity === "critical"
                        ? "bg-danger/20 text-danger"
                        : incident.severity === "high"
                          ? "bg-caution/20 text-caution"
                          : "bg-ash/20 text-smoke",
                    )}
                  >
                    {incident.severity}
                  </span>
                </div>
                <p className="text-caption text-silver mb-3">
                  {incident.description}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {incident.options.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => handleResolve(incident.id, option.id)}
                      className="p-3 rounded-md border border-ash/30 bg-void/80 text-left hover:border-ember/30 transition-colors"
                    >
                      <p className="text-caption text-frost mb-1">
                        {option.label}
                      </p>
                      <p className="text-micro text-smoke">
                        {option.description}
                      </p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {option.effects.budgetImpact !== 0 && (
                          <span className={cn("text-micro", option.effects.budgetImpact > 0 ? "text-danger" : "text-success")}>
                            ${option.effects.budgetImpact > 0 ? "+" : ""}{option.effects.budgetImpact}
                          </span>
                        )}
                        {option.effects.satisfactionImpact !== 0 && (
                          <span className={cn("text-micro", option.effects.satisfactionImpact < 0 ? "text-danger" : "text-success")}>
                            Satisfaction {option.effects.satisfactionImpact > 0 ? "+" : ""}{option.effects.satisfactionImpact}
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Incident log */}
      <h3 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2">
        Incident Log ({incidentLog.length})
      </h3>
      <div className="space-y-1">
        {incidentLog.map((id) => {
          const incident = scenarioData.incidents.find((i) => i.id === id);
          if (!incident) return null;
          return (
            <div
              key={id}
              className="flex items-center justify-between p-2 rounded-md border border-ash/10"
            >
              <span className="text-caption text-silver">{incident.title}</span>
              <span
                className={cn(
                  "text-micro font-mono",
                  incident.resolved ? "text-success" : "text-danger",
                )}
              >
                {incident.resolved ? "RESOLVED" : "ACTIVE"}
              </span>
            </div>
          );
        })}
        {incidentLog.length === 0 && (
          <p className="text-caption text-smoke italic">
            {simulationMode === "live"
              ? "No incidents yet — advance simulation time"
              : "Enter Live mode to begin simulation"}
          </p>
        )}
      </div>
    </div>
  );
}
