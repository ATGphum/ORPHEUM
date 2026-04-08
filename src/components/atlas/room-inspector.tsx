"use client";

import { m, AnimatePresence } from "framer-motion";
import type { Room, Artwork, Pavilion } from "@/types/entities";
import { cn } from "@/lib/utils";

interface RoomInspectorProps {
  room: Room | null;
  pavilion: Pavilion | null;
  artworks: Artwork[];
  onClose: () => void;
}

function Stat({
  label,
  value,
  warn,
}: {
  label: string;
  value: string | number;
  warn?: boolean;
}) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-ash/10">
      <span className="text-caption text-smoke">{label}</span>
      <span
        className={cn(
          "text-caption font-mono",
          warn ? "text-caution" : "text-silver",
        )}
      >
        {value}
      </span>
    </div>
  );
}

export function RoomInspector({
  room,
  pavilion,
  artworks,
  onClose,
}: RoomInspectorProps) {
  return (
    <AnimatePresence>
      {room && (
        <m.div
          key={room.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 20, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="w-80 bg-void/90 backdrop-blur-xl border-l border-ash/30 p-4 overflow-y-auto h-full"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-micro text-smoke font-mono uppercase tracking-wider">
                {pavilion?.name}
              </p>
              <h3 className="font-display text-heading text-frost">
                {room.name}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-smoke hover:text-frost hover:bg-slate-glass/50 transition-colors focus-ring"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Condition badge */}
          <div className="mb-4">
            <span
              className={cn(
                "text-micro font-mono px-2 py-0.5 rounded-md",
                room.currentCondition === "ready"
                  ? "bg-success/10 text-success"
                  : room.currentCondition === "maintenance"
                    ? "bg-danger/10 text-danger"
                    : "bg-caution/10 text-caution",
              )}
            >
              {room.currentCondition.toUpperCase()}
            </span>
          </div>

          {/* Environment Profile */}
          <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
            Environment
          </h4>
          <div className="space-y-0">
            <Stat
              label="Dimensions"
              value={`${room.dimensions.lengthM}×${room.dimensions.widthM}m (${room.dimensions.areaM2}m²)`}
            />
            <Stat label="Ceiling" value={`${room.ceilingHeightM}m`} />
            <Stat
              label="Capacity"
              value={`${room.idealCapacity} ideal / ${room.maxCapacity} max`}
            />
            <Stat label="Seating" value={room.seatingCapacity} />
            <Stat
              label="Power"
              value={`${room.availablePowerKw}kW`}
              warn={room.availablePowerKw < 5}
            />
            <Stat label="Rigging" value={`${room.riggingPoints} pts`} />
            <Stat
              label="Floor Load"
              value={`${room.floorLoadKgM2} kg/m²`}
            />
            <Stat label="Sound Isolation" value={`${room.soundIsolation}/10`} />
            <Stat
              label="Scent Containment"
              value={`${room.scentContainment}/10`}
            />
            <Stat
              label="Humidity"
              value={`${room.humidityRange.min}-${room.humidityRange.max}%`}
            />
            <Stat
              label="Temperature"
              value={`${room.temperatureRange.min}-${room.temperatureRange.max}°C`}
            />
          </div>

          {/* Access */}
          <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
            Access
          </h4>
          <div className="flex gap-2 flex-wrap">
            <span
              className={cn(
                "text-micro px-2 py-0.5 rounded-md",
                room.accessibleEntry
                  ? "bg-success/10 text-success"
                  : "bg-danger/10 text-danger",
              )}
            >
              {room.accessibleEntry ? "Accessible Entry" : "No Accessible Entry"}
            </span>
            <span
              className={cn(
                "text-micro px-2 py-0.5 rounded-md",
                room.elevatorAccess
                  ? "bg-success/10 text-success"
                  : "bg-smoke/10 text-smoke",
              )}
            >
              {room.elevatorAccess ? "Elevator" : "No Elevator"}
            </span>
          </div>

          {/* Assigned Works */}
          <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
            Assigned Works ({artworks.length})
          </h4>
          {artworks.length === 0 ? (
            <p className="text-caption text-smoke italic">No works assigned</p>
          ) : (
            <div className="space-y-2">
              {artworks.map((work) => (
                <div
                  key={work.id}
                  className="p-2 rounded-md border border-ash/20 bg-slate-glass/20"
                >
                  <p className="text-caption text-frost">{work.title}</p>
                  <p className="text-micro text-smoke">
                    {work.type} / energy {work.energyLevel}/5
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Issues */}
          {room.issueIds.length > 0 && (
            <>
              <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
                Issues ({room.issueIds.length})
              </h4>
              <div className="space-y-1">
                {room.issueIds.map((issueId) => (
                  <div
                    key={issueId}
                    className="text-caption text-danger bg-danger/5 px-2 py-1 rounded-md"
                  >
                    {issueId}
                  </div>
                ))}
              </div>
            </>
          )}
        </m.div>
      )}
    </AnimatePresence>
  );
}
