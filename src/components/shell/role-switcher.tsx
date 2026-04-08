"use client";

import { useState, useRef, useEffect } from "react";
import { useStore } from "@/store";
import { ROLE_CONFIG, type Role } from "@/types/enums";
import { cn } from "@/lib/utils";

const ROLES = Object.entries(ROLE_CONFIG) as [Role, (typeof ROLE_CONFIG)[Role]][];

export function RoleSwitcher() {
  const activeRole = useStore((s) => s.activeRole);
  const setRole = useStore((s) => s.setRole);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-ash/50 text-caption text-silver hover:text-frost hover:border-ash transition-colors focus-ring"
      >
        <span className="w-2 h-2 rounded-full bg-ember" />
        <span>{ROLE_CONFIG[activeRole].label}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-56 rounded-lg border border-ash/30 bg-void/95 backdrop-blur-xl shadow-2xl shadow-black/50 overflow-hidden">
          {ROLES.map(([roleId, config]) => (
            <button
              key={roleId}
              onClick={() => {
                setRole(roleId);
                setOpen(false);
              }}
              className={cn(
                "w-full text-left px-4 py-2.5 text-caption transition-colors",
                roleId === activeRole
                  ? "text-ember bg-ember/5"
                  : "text-silver hover:text-frost hover:bg-slate-glass/50",
              )}
            >
              {config.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
