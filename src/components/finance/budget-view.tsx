"use client";

import { useMemo } from "react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

export function BudgetView() {
  const scenarioData = useStore((s) => s.scenarioData);

  const summary = useMemo(() => {
    if (!scenarioData) return null;
    const items = scenarioData.budgetItems;
    const totalPlanned = items.reduce((s, i) => s + i.planned, 0);
    const totalActual = items.reduce((s, i) => s + i.actual, 0);
    const totalCommitted = items.reduce((s, i) => s + i.committed, 0);
    const contingency = items.find((i) => i.category === "contingency");
    const overruns = items.filter((i) => i.actual > i.planned);

    return { totalPlanned, totalActual, totalCommitted, contingency, overruns, items };
  }, [scenarioData]);

  if (!scenarioData || !summary) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const overrunPct = summary.totalPlanned > 0
    ? ((summary.totalActual - summary.totalPlanned) / summary.totalPlanned * 100)
    : 0;

  return (
    <div>
      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 rounded-lg border border-ash/20 bg-void/80">
          <p className="text-micro text-smoke">Planned</p>
          <p className="font-mono text-heading text-frost">${summary.totalPlanned.toLocaleString()}</p>
        </div>
        <div className="p-4 rounded-lg border border-ash/20 bg-void/80">
          <p className="text-micro text-smoke">Actual</p>
          <p className={cn("font-mono text-heading", summary.totalActual > summary.totalPlanned ? "text-danger" : "text-frost")}>
            ${summary.totalActual.toLocaleString()}
          </p>
        </div>
        <div className="p-4 rounded-lg border border-ash/20 bg-void/80">
          <p className="text-micro text-smoke">Committed</p>
          <p className="font-mono text-heading text-silver">${summary.totalCommitted.toLocaleString()}</p>
        </div>
        <div className="p-4 rounded-lg border border-ash/20 bg-void/80">
          <p className="text-micro text-smoke">Variance</p>
          <p className={cn("font-mono text-heading", overrunPct > 0 ? "text-danger" : "text-success")}>
            {overrunPct > 0 ? "+" : ""}{overrunPct.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Contingency alert */}
      {summary.contingency && (
        <div className={cn(
          "mb-6 p-3 rounded-lg border",
          summary.contingency.actual > summary.contingency.planned * 0.8
            ? "border-danger/30 bg-danger/5"
            : "border-ash/20 bg-void/80",
        )}>
          <div className="flex items-center justify-between">
            <span className="text-caption text-smoke">Contingency Reserve</span>
            <span className={cn(
              "font-mono text-caption",
              summary.contingency.actual > summary.contingency.planned * 0.8 ? "text-danger" : "text-frost",
            )}>
              ${(summary.contingency.planned - summary.contingency.actual).toLocaleString()} remaining
            </span>
          </div>
          <div className="mt-2 w-full h-2 rounded-full bg-ash/20 overflow-hidden">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                summary.contingency.actual > summary.contingency.planned * 0.8 ? "bg-danger" : "bg-success",
              )}
              style={{
                width: `${Math.min(100, (summary.contingency.actual / summary.contingency.planned) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Line items table */}
      <div className="border border-ash/20 rounded-lg overflow-hidden">
        <div className="grid grid-cols-6 gap-2 p-3 border-b border-ash/20 bg-slate-glass/30">
          <span className="text-micro text-smoke font-mono col-span-2">Item</span>
          <span className="text-micro text-smoke font-mono text-right">Planned</span>
          <span className="text-micro text-smoke font-mono text-right">Actual</span>
          <span className="text-micro text-smoke font-mono text-right">Variance</span>
          <span className="text-micro text-smoke font-mono text-right">Criticality</span>
        </div>
        {summary.items.map((item) => {
          const variance = item.planned - item.actual;
          return (
            <div key={item.id} className="grid grid-cols-6 gap-2 p-3 border-b border-ash/10 hover:bg-slate-glass/10 transition-colors">
              <div className="col-span-2">
                <p className="text-caption text-frost">{item.label}</p>
                <p className="text-micro text-smoke">{item.category}</p>
              </div>
              <p className="text-caption font-mono text-silver text-right">${item.planned.toLocaleString()}</p>
              <p className={cn("text-caption font-mono text-right", item.actual > item.planned ? "text-danger" : "text-silver")}>
                ${item.actual.toLocaleString()}
              </p>
              <p className={cn("text-caption font-mono text-right", variance < 0 ? "text-danger" : "text-success")}>
                {variance >= 0 ? "+" : ""}{variance.toLocaleString()}
              </p>
              <p className="text-right">
                <span className={cn(
                  "text-micro px-1.5 py-0.5 rounded",
                  item.criticality === "critical" ? "bg-danger/10 text-danger" :
                  item.criticality === "high" ? "bg-caution/10 text-caution" :
                  "bg-ash/20 text-smoke",
                )}>
                  {item.criticality}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
