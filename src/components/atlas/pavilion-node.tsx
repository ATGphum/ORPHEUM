"use client";

import { m } from "framer-motion";
import type { Pavilion, Room } from "@/types/entities";
import { cn } from "@/lib/utils";

interface PavilionNodeProps {
  pavilion: Pavilion;
  rooms: Room[];
  x: number;
  y: number;
  selected: boolean;
  onSelect: (id: string) => void;
}

export function PavilionNode({
  pavilion,
  rooms,
  x,
  y,
  selected,
  onSelect,
}: PavilionNodeProps) {
  const issueCount = rooms.reduce((sum, r) => sum + r.issueIds.length, 0);
  const totalCapacity = rooms.reduce((sum, r) => sum + r.maxCapacity, 0);
  const assignedWorks = rooms.reduce(
    (sum, r) => sum + r.assignedWorkIds.length,
    0,
  );

  return (
    <m.g
      className="cursor-pointer"
      onClick={() => onSelect(pavilion.id)}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Outer glow */}
      <circle
        cx={x}
        cy={y}
        r={70}
        className={cn(
          "transition-all duration-300",
          selected
            ? "fill-violet-haze/10 stroke-violet-haze/30"
            : "fill-transparent stroke-transparent",
        )}
        strokeWidth={1}
      />

      {/* Main circle */}
      <circle
        cx={x}
        cy={y}
        r={55}
        className={cn(
          "transition-all duration-300 stroke-1",
          selected
            ? "fill-slate-glass stroke-violet-haze/50"
            : "fill-void/80 stroke-ash/40 hover:stroke-ash/70",
        )}
      />

      {/* Issue indicator */}
      {issueCount > 0 && (
        <circle cx={x + 40} cy={y - 40} r={10} className="fill-danger/80" />
      )}
      {issueCount > 0 && (
        <text
          x={x + 40}
          y={y - 36}
          textAnchor="middle"
          className="fill-frost text-micro font-mono"
          fontSize={10}
        >
          {issueCount}
        </text>
      )}

      {/* Pavilion name */}
      <text
        x={x}
        y={y - 8}
        textAnchor="middle"
        className="fill-frost font-display text-caption"
        fontSize={13}
      >
        {pavilion.name}
      </text>

      {/* Stats */}
      <text
        x={x}
        y={y + 8}
        textAnchor="middle"
        className="fill-smoke font-mono"
        fontSize={10}
      >
        {rooms.length} rooms
      </text>
      <text
        x={x}
        y={y + 22}
        textAnchor="middle"
        className="fill-smoke font-mono"
        fontSize={9}
      >
        {assignedWorks} works / {totalCapacity} cap
      </text>
    </m.g>
  );
}
