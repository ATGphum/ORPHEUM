"use client";

import { type ReactNode } from "react";
import { useStore } from "@/store";
import { Topbar } from "@/components/shell/topbar";
import { Sidebar } from "@/components/shell/sidebar";
import { ScoreRibbon } from "@/components/shell/score-ribbon";
import { CommandPalette } from "@/components/shell/command-palette";
import { ScoreProvider } from "@/components/shell/score-provider";
import { cn } from "@/lib/utils";

export default function ShellLayout({ children }: { children: ReactNode }) {
  const sidebarOpen = useStore((s) => s.sidebarOpen);

  return (
    <div className="min-h-screen bg-obsidian">
      <Topbar />
      <Sidebar />
      <CommandPalette />
      <ScoreProvider />

      <div
        className={cn(
          "pt-14 transition-[margin-left] duration-200",
          sidebarOpen ? "ml-56" : "ml-14",
        )}
      >
        <ScoreRibbon />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
