"use client";

import { useMemo, useState } from "react";
import { useStore } from "@/store";
import type { EventActivation } from "@/types/entities";
import { cn } from "@/lib/utils";

// Timeline runs from 10:00 to 23:00 (13 hours)
const TIMELINE_START = 10;
const TIMELINE_END = 23;
const HOURS = Array.from({ length: TIMELINE_END - TIMELINE_START + 1 }, (_, i) => TIMELINE_START + i);

function getHour(iso: string): number {
  return new Date(iso).getHours() + new Date(iso).getMinutes() / 60;
}

function eventToTimePosition(event: EventActivation) {
  const start = getHour(event.start);
  const end = getHour(event.end);
  const setupStart = getHour(event.setupStart);
  const teardownEnd = getHour(event.teardownEnd);
  return { start, end, setupStart, teardownEnd };
}

interface Conflict {
  type: "roomOverlap" | "staffConflict" | "soundConflict";
  message: string;
  eventIds: [string, string];
}

function detectConflicts(events: EventActivation[]): Conflict[] {
  const conflicts: Conflict[] = [];

  for (let i = 0; i < events.length; i++) {
    for (let j = i + 1; j < events.length; j++) {
      const a = events[i];
      const b = events[j];
      const posA = eventToTimePosition(a);
      const posB = eventToTimePosition(b);

      // Room overlap (including setup/teardown)
      if (a.roomId === b.roomId) {
        if (posA.setupStart < posB.teardownEnd && posB.setupStart < posA.teardownEnd) {
          conflicts.push({
            type: "roomOverlap",
            message: `"${a.title}" and "${b.title}" overlap in the same room (including setup/teardown)`,
            eventIds: [a.id, b.id],
          });
        }
      }

      // Staff conflict (shared roles during overlap)
      if (posA.start < posB.end && posB.start < posA.end) {
        const sharedRoles = a.staffNeeded.filter((sn) =>
          b.staffNeeded.some((bn) => bn.role === sn.role),
        );
        if (sharedRoles.length > 0) {
          conflicts.push({
            type: "staffConflict",
            message: `"${a.title}" and "${b.title}" need the same ${sharedRoles.map((r) => r.role).join(", ")} staff simultaneously`,
            eventIds: [a.id, b.id],
          });
        }
      }
    }
  }

  return conflicts;
}

export function Timeline() {
  const scenarioData = useStore((s) => s.scenarioData);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const conflicts = useMemo(
    () => (scenarioData ? detectConflicts(scenarioData.events) : []),
    [scenarioData],
  );

  const conflictEventIds = useMemo(
    () => new Set(conflicts.flatMap((c) => c.eventIds)),
    [conflicts],
  );

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  // Group events by room
  const roomEvents = new Map<string, EventActivation[]>();
  for (const event of scenarioData.events) {
    const list = roomEvents.get(event.roomId) ?? [];
    list.push(event);
    roomEvents.set(event.roomId, list);
  }

  const selectedEvent = selectedEventId
    ? scenarioData.events.find((e) => e.id === selectedEventId)
    : null;

  return (
    <div>
      {/* Conflicts banner */}
      {conflicts.length > 0 && (
        <div className="mb-4 p-3 rounded-lg border border-danger/20 bg-danger/5">
          <h4 className="text-caption text-danger font-semibold mb-1">
            {conflicts.length} Scheduling Conflicts
          </h4>
          {conflicts.slice(0, 5).map((c, i) => (
            <p key={i} className="text-micro text-danger/80">
              {c.message}
            </p>
          ))}
        </div>
      )}

      {/* Timeline grid */}
      <div className="overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Hour markers */}
          <div className="flex border-b border-ash/20 mb-2">
            <div className="w-32 shrink-0" />
            {HOURS.map((h) => (
              <div key={h} className="flex-1 text-micro font-mono text-smoke text-center">
                {h}:00
              </div>
            ))}
          </div>

          {/* Room rows */}
          {[...roomEvents.entries()].map(([roomId, events]) => {
            const room = scenarioData.rooms.find((r) => r.id === roomId);
            return (
              <div key={roomId} className="flex items-center h-12 border-b border-ash/10">
                <div className="w-32 shrink-0 text-caption text-silver truncate pr-2">
                  {room?.name ?? roomId}
                </div>
                <div className="flex-1 relative h-8">
                  {events.map((event) => {
                    const pos = eventToTimePosition(event);
                    const leftPct =
                      ((pos.setupStart - TIMELINE_START) / (TIMELINE_END - TIMELINE_START)) * 100;
                    const widthPct =
                      ((pos.teardownEnd - pos.setupStart) / (TIMELINE_END - TIMELINE_START)) * 100;
                    const liveLeftPct =
                      ((pos.start - pos.setupStart) / (pos.teardownEnd - pos.setupStart)) * 100;
                    const liveWidthPct =
                      ((pos.end - pos.start) / (pos.teardownEnd - pos.setupStart)) * 100;
                    const hasConflict = conflictEventIds.has(event.id);

                    return (
                      <button
                        key={event.id}
                        onClick={() => setSelectedEventId(event.id)}
                        className={cn(
                          "absolute top-0 h-full rounded-md transition-colors text-left overflow-hidden",
                          hasConflict
                            ? "bg-danger/15 border border-danger/30"
                            : selectedEventId === event.id
                              ? "bg-ember/15 border border-ember/30"
                              : "bg-slate-glass/60 border border-ash/20 hover:border-ash/40",
                        )}
                        style={{
                          left: `${leftPct}%`,
                          width: `${widthPct}%`,
                        }}
                        title={event.title}
                      >
                        {/* Live portion highlight */}
                        <div
                          className="absolute top-0 h-full bg-violet-haze/20 rounded-md"
                          style={{ left: `${liveLeftPct}%`, width: `${liveWidthPct}%` }}
                        />
                        <span className="relative text-micro text-frost px-1 truncate block">
                          {event.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected event detail */}
      {selectedEvent && (
        <div className="mt-4 p-4 rounded-lg border border-ash/20 bg-void/80">
          <div className="flex items-baseline justify-between mb-2">
            <h3 className="font-display text-subhead text-frost">
              {selectedEvent.title}
            </h3>
            <span className="text-micro font-mono text-smoke">{selectedEvent.type}</span>
          </div>
          <div className="grid grid-cols-4 gap-4 text-caption text-silver">
            <div>
              <span className="text-smoke">Time</span>
              <p>{new Date(selectedEvent.start).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} - {new Date(selectedEvent.end).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
            </div>
            <div>
              <span className="text-smoke">Audience</span>
              <p>{selectedEvent.audienceExpected}</p>
            </div>
            <div>
              <span className="text-smoke">Noise</span>
              <p>{selectedEvent.noiseLevel}/10</p>
            </div>
            <div>
              <span className="text-smoke">Risk</span>
              <p>{selectedEvent.riskLevel}/5</p>
            </div>
          </div>
          {selectedEvent.staffNeeded.length > 0 && (
            <div className="mt-2 flex gap-2 flex-wrap">
              {selectedEvent.staffNeeded.map((s) => (
                <span key={s.role} className="text-micro px-2 py-0.5 rounded-md bg-slate-glass text-smoke">
                  {s.count}x {s.role}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
