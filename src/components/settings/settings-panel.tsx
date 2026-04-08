"use client";

import { useState } from "react";
import { useStore } from "@/store";
import {
  clearLocalStorage,
  exportStateAsJSON,
  importStateFromJSON,
  saveSnapshot,
  listSnapshots,
  loadSnapshot,
  deleteSnapshot,
} from "@/store/persistence";
import { cn } from "@/lib/utils";

export function SettingsPanel() {
  const reducedMotion = useStore((s) => s.reducedMotion);
  const setReducedMotion = useStore((s) => s.setReducedMotion);
  const scenarioData = useStore((s) => s.scenarioData);
  const activeScenarioId = useStore((s) => s.activeScenarioId);
  const loadScenario = useStore((s) => s.loadScenario);

  const [snapshotName, setSnapshotName] = useState("");
  const [snapshots, setSnapshots] = useState(() => listSnapshots());
  const [importError, setImportError] = useState<string | null>(null);

  function handleSaveSnapshot() {
    if (!scenarioData || !activeScenarioId || !snapshotName.trim()) return;
    saveSnapshot(snapshotName.trim(), activeScenarioId, scenarioData);
    setSnapshotName("");
    setSnapshots(listSnapshots());
  }

  function handleLoadSnapshot(id: string) {
    const snap = loadSnapshot(id);
    if (snap) {
      loadScenario(snap.data);
    }
  }

  function handleDeleteSnapshot(id: string) {
    deleteSnapshot(id);
    setSnapshots(listSnapshots());
  }

  function handleExport() {
    if (!scenarioData) return;
    const json = exportStateAsJSON(scenarioData);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `orpheum-${activeScenarioId ?? "export"}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const data = importStateFromJSON(reader.result as string);
      if (data) {
        loadScenario(data);
        setImportError(null);
      } else {
        setImportError("Invalid file format");
      }
    };
    reader.readAsText(file);
  }

  function handleReset() {
    clearLocalStorage();
    window.location.reload();
  }

  return (
    <div className="max-w-2xl space-y-8">
      {/* Motion */}
      <section>
        <h2 className="font-display text-heading text-frost mb-4">Motion</h2>
        <label className="flex items-center gap-3 cursor-pointer">
          <button
            onClick={() => setReducedMotion(!reducedMotion)}
            className={cn(
              "w-10 h-6 rounded-full transition-colors relative",
              reducedMotion ? "bg-ember" : "bg-ash",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-frost transition-transform",
                reducedMotion && "translate-x-4",
              )}
            />
          </button>
          <span className="text-body text-silver">Reduced motion</span>
        </label>
      </section>

      {/* Snapshots */}
      <section>
        <h2 className="font-display text-heading text-frost mb-4">Snapshots</h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={snapshotName}
            onChange={(e) => setSnapshotName(e.target.value)}
            placeholder="Snapshot name..."
            className="flex-1 bg-void border border-ash/50 text-frost placeholder:text-smoke rounded-md px-3 py-2 text-caption focus:border-ember focus:ring-1 focus:ring-ember/30 outline-none"
          />
          <button
            onClick={handleSaveSnapshot}
            disabled={!scenarioData || !snapshotName.trim()}
            className="px-4 py-2 rounded-md bg-ember text-obsidian text-caption font-semibold disabled:opacity-30 transition-colors"
          >
            Save
          </button>
        </div>
        {snapshots.length > 0 ? (
          <div className="space-y-2">
            {snapshots.map((snap) => (
              <div
                key={snap.id}
                className="flex items-center justify-between p-3 rounded-md border border-ash/20 bg-void/80"
              >
                <div>
                  <p className="text-caption text-frost">{snap.name}</p>
                  <p className="text-micro text-smoke">
                    {new Date(snap.timestamp).toLocaleString()} / {snap.scenarioId}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleLoadSnapshot(snap.id)}
                    className="text-micro text-ember hover:underline"
                  >
                    Load
                  </button>
                  <button
                    onClick={() => handleDeleteSnapshot(snap.id)}
                    className="text-micro text-smoke hover:text-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-caption text-smoke">No snapshots saved</p>
        )}
      </section>

      {/* Export/Import */}
      <section>
        <h2 className="font-display text-heading text-frost mb-4">Data</h2>
        <div className="flex gap-3">
          <button
            onClick={handleExport}
            disabled={!scenarioData}
            className="px-4 py-2 rounded-md border border-ash text-caption text-silver hover:text-frost transition-colors disabled:opacity-30"
          >
            Export as JSON
          </button>
          <label className="px-4 py-2 rounded-md border border-ash text-caption text-silver hover:text-frost transition-colors cursor-pointer">
            Import JSON
            <input type="file" accept=".json" onChange={handleImport} className="hidden" />
          </label>
        </div>
        {importError && (
          <p className="text-caption text-danger mt-2">{importError}</p>
        )}
      </section>

      {/* Reset */}
      <section>
        <h2 className="font-display text-heading text-frost mb-4">Reset</h2>
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-md bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20 text-caption transition-colors"
        >
          Reset All Data
        </button>
        <p className="text-micro text-smoke mt-2">
          Clears localStorage and reloads the app. You will need to select a scenario again.
        </p>
      </section>
    </div>
  );
}
