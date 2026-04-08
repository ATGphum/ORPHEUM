"use client";

import { useMemo } from "react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { Task, Staff } from "@/types/entities";

function TaskCard({ task, staff }: { task: Task; staff: Staff[] }) {
  const assignedStaff = staff.filter((s) => task.assignedStaffIds.includes(s.id));
  return (
    <div
      className={cn(
        "p-3 rounded-md border",
        task.status === "blocked" ? "border-danger/30 bg-danger/5" :
        task.status === "overdue" ? "border-caution/30 bg-caution/5" :
        task.status === "completed" ? "border-success/20 bg-success/5" :
        "border-ash/20 bg-void/80",
      )}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-caption text-frost">{task.title}</span>
        <span
          className={cn(
            "text-micro font-mono px-1.5 py-0.5 rounded",
            task.status === "blocked" ? "text-danger bg-danger/10" :
            task.status === "completed" ? "text-success bg-success/10" :
            task.status === "overdue" ? "text-caution bg-caution/10" :
            "text-smoke bg-ash/20",
          )}
        >
          {task.status}
        </span>
      </div>
      <p className="text-micro text-smoke">{task.category} / {task.estimatedHours}h</p>
      {task.blockers.length > 0 && (
        <p className="text-micro text-danger mt-1">Blocked: {task.blockers.join(", ")}</p>
      )}
      {assignedStaff.length > 0 && (
        <div className="flex gap-1 mt-1 flex-wrap">
          {assignedStaff.map((s) => (
            <span
              key={s.id}
              className={cn(
                "text-micro px-1.5 py-0.5 rounded",
                s.fatigueScore > 70 ? "bg-caution/10 text-caution" : "bg-slate-glass text-smoke",
              )}
            >
              {s.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function OperationsBoard() {
  const scenarioData = useStore((s) => s.scenarioData);

  const stats = useMemo(() => {
    if (!scenarioData) return null;
    const tasks = scenarioData.tasks;
    return {
      total: tasks.length,
      completed: tasks.filter((t) => t.status === "completed").length,
      blocked: tasks.filter((t) => t.status === "blocked").length,
      inProgress: tasks.filter((t) => t.status === "inProgress").length,
      pending: tasks.filter((t) => t.status === "pending").length,
      overdue: tasks.filter((t) => t.status === "overdue").length,
      fatiguedStaff: scenarioData.staff.filter((s) => s.fatigueScore > 70).length,
    };
  }, [scenarioData]);

  if (!scenarioData || !stats) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  // Group tasks by status
  const columns = [
    { key: "blocked", label: "Blocked", tasks: scenarioData.tasks.filter((t) => t.status === "blocked") },
    { key: "pending", label: "Pending", tasks: scenarioData.tasks.filter((t) => t.status === "pending") },
    { key: "inProgress", label: "In Progress", tasks: scenarioData.tasks.filter((t) => t.status === "inProgress") },
    { key: "completed", label: "Completed", tasks: scenarioData.tasks.filter((t) => t.status === "completed") },
  ];

  return (
    <div>
      {/* Stats bar */}
      <div className="flex gap-4 mb-6">
        {[
          { label: "Total", value: stats.total, color: "text-frost" },
          { label: "Completed", value: stats.completed, color: "text-success" },
          { label: "Blocked", value: stats.blocked, color: "text-danger" },
          { label: "In Progress", value: stats.inProgress, color: "text-info" },
          { label: "Fatigued Staff", value: stats.fatiguedStaff, color: stats.fatiguedStaff > 0 ? "text-caution" : "text-smoke" },
        ].map((s) => (
          <div key={s.label} className="p-3 rounded-lg border border-ash/20 bg-void/80 min-w-24">
            <p className="text-micro text-smoke">{s.label}</p>
            <p className={cn("font-mono text-heading", s.color)}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Task columns */}
      <div className="grid grid-cols-4 gap-4">
        {columns.map((col) => (
          <div key={col.key}>
            <h3 className="text-micro text-smoke font-mono uppercase tracking-wider mb-3">
              {col.label} ({col.tasks.length})
            </h3>
            <div className="space-y-2">
              {col.tasks.map((task) => (
                <TaskCard key={task.id} task={task} staff={scenarioData.staff} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
