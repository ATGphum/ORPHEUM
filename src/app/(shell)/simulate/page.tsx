"use client";

import { LiveControl } from "@/components/simulation/live-control";

export default function SimulatePage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        SIMULATE
      </h1>
      <LiveControl />
    </div>
  );
}
