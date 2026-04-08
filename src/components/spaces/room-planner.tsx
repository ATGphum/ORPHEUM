"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/store";
import { validateAssignment } from "@/lib/constraints";
import type { Room, Artwork, ValidationResult } from "@/types/entities";
import { cn } from "@/lib/utils";

export function RoomPlanner() {
  const scenarioData = useStore((s) => s.scenarioData);
  const assignWorkToRoom = useStore((s) => s.assignWorkToRoom);
  const unassignWork = useStore((s) => s.unassignWork);

  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [assigningWorkId, setAssigningWorkId] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(null);

  const unassignedWorks = useMemo(
    () => scenarioData?.artworks.filter((a) => !a.assignedRoomId) ?? [],
    [scenarioData],
  );

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const selectedRoom = selectedRoomId
    ? scenarioData.rooms.find((r) => r.id === selectedRoomId) ?? null
    : null;

  const roomArtworks = selectedRoom
    ? selectedRoom.assignedWorkIds
        .map((id) => scenarioData.artworks.find((a) => a.id === id))
        .filter(Boolean) as Artwork[]
    : [];

  function handlePreviewAssignment(work: Artwork, room: Room) {
    const existing = room.assignedWorkIds
      .map((id) => scenarioData!.artworks.find((a) => a.id === id))
      .filter(Boolean) as Artwork[];
    const result = validateAssignment(room, work, existing);
    setValidationResult(result);
    setAssigningWorkId(work.id);
  }

  function handleConfirmAssignment() {
    if (!assigningWorkId || !selectedRoomId) return;
    assignWorkToRoom(assigningWorkId, selectedRoomId);
    setAssigningWorkId(null);
    setValidationResult(null);
  }

  function handleUnassign(workId: string) {
    unassignWork(workId);
  }

  return (
    <div className="flex gap-6 h-[calc(100vh-12rem)]">
      {/* Room list */}
      <div className="w-64 shrink-0 overflow-y-auto space-y-2">
        <h3 className="text-micro text-smoke font-mono uppercase tracking-wider mb-3">
          Rooms
        </h3>
        {scenarioData.rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => {
              setSelectedRoomId(room.id);
              setAssigningWorkId(null);
              setValidationResult(null);
            }}
            className={cn(
              "w-full text-left p-3 rounded-lg border transition-colors",
              selectedRoomId === room.id
                ? "border-ember/40 bg-ember/5"
                : "border-ash/20 bg-void/80 hover:border-ash/40",
            )}
          >
            <p className="text-caption text-frost truncate">{room.name}</p>
            <p className="text-micro text-smoke">
              {room.assignedWorkIds.length} works / {room.dimensions.areaM2}m²
            </p>
          </button>
        ))}
      </div>

      {/* Center: room detail + assigned works */}
      <div className="flex-1 overflow-y-auto">
        {selectedRoom ? (
          <>
            <div className="flex items-baseline gap-3 mb-4">
              <h3 className="font-display text-heading text-frost">
                {selectedRoom.name}
              </h3>
              <span className="text-caption text-smoke font-mono">
                {selectedRoom.dimensions.areaM2}m² / {selectedRoom.availablePowerKw}kW / {selectedRoom.riggingPoints} rigging pts
              </span>
            </div>

            {/* Assigned works */}
            <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2">
              Assigned ({roomArtworks.length})
            </h4>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {roomArtworks.map((work) => (
                <div
                  key={work.id}
                  className="p-3 rounded-md border border-ash/20 bg-void/80 flex items-start justify-between"
                >
                  <div>
                    <p className="text-caption text-frost">{work.title}</p>
                    <p className="text-micro text-smoke">{work.type} / {work.floorAreaRequired}m²</p>
                  </div>
                  <button
                    onClick={() => handleUnassign(work.id)}
                    className="text-micro text-smoke hover:text-danger transition-colors p-1"
                    title="Unassign"
                  >
                    x
                  </button>
                </div>
              ))}
              {roomArtworks.length === 0 && (
                <p className="text-caption text-smoke italic col-span-2">
                  No works assigned — select one from the right panel
                </p>
              )}
            </div>

            {/* Validation preview */}
            {validationResult && assigningWorkId && (
              <div className="mb-4 p-4 rounded-lg border border-ash/20 bg-void/80">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-caption text-frost">
                    Assignment Preview: {scenarioData.artworks.find((a) => a.id === assigningWorkId)?.title}
                  </h4>
                  <span
                    className={cn(
                      "text-micro font-mono px-2 py-0.5 rounded-md",
                      validationResult.severity === "valid"
                        ? "bg-success/10 text-success"
                        : validationResult.severity === "warning"
                          ? "bg-caution/10 text-caution"
                          : "bg-danger/10 text-danger",
                    )}
                  >
                    {validationResult.severity.toUpperCase()}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  {validationResult.checks
                    .filter((c) => !c.passed || c.severity !== "valid")
                    .map((check) => (
                      <div
                        key={check.name}
                        className={cn(
                          "text-micro px-2 py-1 rounded",
                          check.severity === "blocked"
                            ? "bg-danger/5 text-danger"
                            : check.severity === "warning"
                              ? "bg-caution/5 text-caution"
                              : "text-smoke",
                        )}
                      >
                        {check.message}
                      </div>
                    ))}
                  {validationResult.checks.every((c) => c.passed && c.severity === "valid") && (
                    <p className="text-micro text-success">All 16 checks passed</p>
                  )}
                </div>

                <div className="flex gap-2">
                  {validationResult.severity !== "blocked" && (
                    <button
                      onClick={handleConfirmAssignment}
                      className="px-3 py-1.5 rounded-md bg-ember text-obsidian text-caption font-semibold hover:bg-ember/90 transition-colors"
                    >
                      Confirm Assignment
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setAssigningWorkId(null);
                      setValidationResult(null);
                    }}
                    className="px-3 py-1.5 rounded-md border border-ash text-caption text-silver hover:text-frost transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="text-body text-smoke">Select a room from the left panel</p>
        )}
      </div>

      {/* Unassigned works panel */}
      <div className="w-72 shrink-0 overflow-y-auto border-l border-ash/20 pl-4">
        <h3 className="text-micro text-smoke font-mono uppercase tracking-wider mb-3">
          Unassigned Works ({unassignedWorks.length})
        </h3>
        <div className="space-y-2">
          {unassignedWorks.map((work) => (
            <button
              key={work.id}
              onClick={() => selectedRoom && handlePreviewAssignment(work, selectedRoom)}
              disabled={!selectedRoom}
              className={cn(
                "w-full text-left p-3 rounded-md border transition-colors",
                selectedRoom
                  ? "border-ash/20 bg-void/80 hover:border-violet-haze/30 cursor-pointer"
                  : "border-ash/10 bg-void/40 cursor-not-allowed opacity-50",
                assigningWorkId === work.id && "border-ember/40 bg-ember/5",
              )}
            >
              <p className="text-caption text-frost truncate">{work.title}</p>
              <p className="text-micro text-smoke">
                {work.type} / {work.floorAreaRequired}m² / {work.powerRequiredKw}kW
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
