"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/store";
import type { Room } from "@/types/entities";
import { PavilionNode } from "./pavilion-node";
import { RoomInspector } from "./room-inspector";

// Layout positions for pavilions in the SVG canvas
// These form a dreamlike constellation pattern
const PAVILION_POSITIONS: Record<number, { x: number; y: number }> = {
  0: { x: 400, y: 200 },
  1: { x: 200, y: 350 },
  2: { x: 600, y: 350 },
  3: { x: 300, y: 500 },
  4: { x: 500, y: 500 },
};

export function CampusMap() {
  const scenarioData = useStore((s) => s.scenarioData);
  const [selectedPavilionId, setSelectedPavilionId] = useState<string | null>(
    null,
  );
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

  const pavilionRooms = useMemo(() => {
    if (!scenarioData) return new Map<string, Room[]>();
    const map = new Map<string, Room[]>();
    for (const p of scenarioData.pavilions) {
      map.set(
        p.id,
        scenarioData.rooms.filter((r) => r.pavilionId === p.id),
      );
    }
    return map;
  }, [scenarioData]);

  if (!scenarioData) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-body text-smoke">
          Select a scenario to view the campus
        </p>
      </div>
    );
  }

  const selectedPavilion = scenarioData.pavilions.find(
    (p) => p.id === selectedPavilionId,
  );
  const selectedRoom = selectedRoomId
    ? scenarioData.rooms.find((r) => r.id === selectedRoomId) ?? null
    : null;
  const selectedRoomArtworks = selectedRoom
    ? selectedRoom.assignedWorkIds
        .map((id) => scenarioData.artworks.find((a) => a.id === id))
        .filter(Boolean) as typeof scenarioData.artworks
    : [];
  const roomPavilion = selectedRoom
    ? scenarioData.pavilions.find((p) => p.id === selectedRoom.pavilionId) ?? null
    : null;

  return (
    <div className="flex h-[calc(100vh-10rem)]">
      {/* Map */}
      <div className="flex-1 relative">
        <svg
          viewBox="0 0 800 650"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background grain */}
          <defs>
            <radialGradient id="atlas-glow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0A0A0F" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="650" fill="url(#atlas-glow)" />

          {/* Connection paths between pavilions */}
          {scenarioData.pavilions.map((pavilion, i) =>
            pavilion.connectedPavilionIds.map((connId) => {
              const j = scenarioData.pavilions.findIndex(
                (p) => p.id === connId,
              );
              if (j <= i) return null; // Only draw once per pair
              const posA = PAVILION_POSITIONS[i] ?? { x: 400, y: 300 };
              const posB = PAVILION_POSITIONS[j] ?? { x: 400, y: 300 };
              return (
                <line
                  key={`${pavilion.id}-${connId}`}
                  x1={posA.x}
                  y1={posA.y}
                  x2={posB.x}
                  y2={posB.y}
                  className="stroke-ash/20"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
              );
            }),
          )}

          {/* Pavilion nodes */}
          {scenarioData.pavilions.map((pavilion, i) => {
            const pos = PAVILION_POSITIONS[i] ?? { x: 400, y: 300 };
            return (
              <PavilionNode
                key={pavilion.id}
                pavilion={pavilion}
                rooms={pavilionRooms.get(pavilion.id) ?? []}
                x={pos.x}
                y={pos.y}
                selected={selectedPavilionId === pavilion.id}
                onSelect={setSelectedPavilionId}
              />
            );
          })}
        </svg>

        {/* Room list for selected pavilion */}
        {selectedPavilion && (
          <div className="absolute bottom-4 left-4 right-4 bg-void/90 backdrop-blur-xl border border-ash/20 rounded-lg p-4 max-h-48 overflow-y-auto">
            <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2">
              {selectedPavilion.name} — Rooms
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {(pavilionRooms.get(selectedPavilion.id) ?? []).map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`text-left p-2 rounded-md border transition-colors text-caption ${
                    selectedRoomId === room.id
                      ? "border-ember/40 bg-ember/5 text-frost"
                      : "border-ash/20 text-silver hover:border-ash/40"
                  }`}
                >
                  <p className="truncate">{room.name}</p>
                  <p className="text-micro text-smoke mt-0.5">
                    {room.assignedWorkIds.length} works
                    {room.issueIds.length > 0 && (
                      <span className="text-danger ml-1">
                        {room.issueIds.length} issues
                      </span>
                    )}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Room Inspector */}
      <RoomInspector
        room={selectedRoom}
        pavilion={roomPavilion ?? null}
        artworks={selectedRoomArtworks}
        onClose={() => setSelectedRoomId(null)}
      />
    </div>
  );
}
