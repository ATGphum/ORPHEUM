"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  label: string;
  category: string;
  action: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const open = useStore((s) => s.commandPaletteOpen);
  const setOpen = useStore((s) => s.setCommandPaletteOpen);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: Command[] = [
    { id: "atlas", label: "Go to Campus Atlas", category: "Navigate", action: () => router.push("/atlas") },
    { id: "collection", label: "Go to Collection", category: "Navigate", action: () => router.push("/collection") },
    { id: "spaces", label: "Go to Room Planner", category: "Navigate", action: () => router.push("/spaces") },
    { id: "narrative", label: "Go to Narrative", category: "Navigate", action: () => router.push("/narrative") },
    { id: "program", label: "Go to Program", category: "Navigate", action: () => router.push("/program") },
    { id: "operations", label: "Go to Operations", category: "Navigate", action: () => router.push("/operations") },
    { id: "finance", label: "Go to Finance", category: "Navigate", action: () => router.push("/finance") },
    { id: "compliance", label: "Go to Compliance", category: "Navigate", action: () => router.push("/compliance") },
    { id: "simulate", label: "Go to Simulate", category: "Navigate", action: () => router.push("/simulate") },
    { id: "postmortem", label: "Go to Postmortem", category: "Navigate", action: () => router.push("/postmortem") },
    { id: "settings", label: "Go to Settings", category: "Navigate", action: () => router.push("/settings") },
  ];

  const filtered = query
    ? commands.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase()),
      )
    : commands;

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery("");
    setSelectedIndex(0);
  }, [setOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (e.key === "Escape" && open) {
        handleClose();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, setOpen, handleClose]);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      setSelectedIndex(0);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  function handleSelect(cmd: Command) {
    cmd.action();
    handleClose();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && filtered[selectedIndex]) {
      handleSelect(filtered[selectedIndex]);
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[100] bg-obsidian/60 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Palette */}
      <div className="fixed top-[20%] left-1/2 -translate-x-1/2 z-[101] w-full max-w-lg rounded-lg border border-ash/30 bg-void/95 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
        <div className="p-3 border-b border-ash/20">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command..."
            className="w-full bg-transparent text-body text-frost placeholder:text-smoke outline-none"
          />
        </div>

        <div className="max-h-72 overflow-y-auto p-1">
          {filtered.map((cmd, i) => (
            <button
              key={cmd.id}
              onClick={() => handleSelect(cmd)}
              className={cn(
                "w-full text-left px-3 py-2 rounded-md text-caption transition-colors",
                i === selectedIndex
                  ? "bg-slate-glass text-frost"
                  : "text-silver hover:bg-slate-glass/50",
              )}
            >
              <span className="text-micro text-smoke mr-2">{cmd.category}</span>
              {cmd.label}
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="px-3 py-4 text-center text-caption text-smoke">
              No results
            </p>
          )}
        </div>
      </div>
    </>
  );
}
