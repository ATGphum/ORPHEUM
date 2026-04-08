"use client";

import { RoomPlanner } from "@/components/spaces/room-planner";

export default function SpacesPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        ROOM PLANNER
      </h1>
      <RoomPlanner />
    </div>
  );
}
