"use client";

import { useStore } from "@/store";
import { RoleSwitcher } from "./role-switcher";
import { ViewModeSwitcher } from "./view-mode-switcher";
import { StatusStrip } from "./status-strip";

export function Topbar() {
  const toggleSidebar = useStore((s) => s.toggleSidebar);
  const setCommandPaletteOpen = useStore((s) => s.setCommandPaletteOpen);
  const scenarioData = useStore((s) => s.scenarioData);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-4 border-b border-ash/30 bg-obsidian/90 backdrop-blur-xl">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-1.5 rounded-md text-smoke hover:text-frost hover:bg-slate-glass/50 transition-colors focus-ring"
          aria-label="Toggle sidebar"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path
              d="M2 4.5h14M2 9h14M2 13.5h14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <span className="font-display text-subhead tracking-wider uppercase text-frost">
          ORPHEUM
        </span>
        {scenarioData && (
          <span className="text-caption text-smoke font-mono">
            {scenarioData.meta.name}
          </span>
        )}
      </div>

      {/* Center section */}
      <div className="flex items-center gap-3">
        <ViewModeSwitcher />
        <StatusStrip />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-ash/50 text-smoke text-caption hover:text-frost hover:border-ash transition-colors focus-ring"
        >
          <span>Search</span>
          <kbd className="font-mono text-micro bg-slate-glass px-1.5 py-0.5 rounded">
            Cmd+K
          </kbd>
        </button>
        <RoleSwitcher />
      </div>
    </header>
  );
}
