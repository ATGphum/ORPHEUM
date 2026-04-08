"use client";

import { ArcBuilder } from "@/components/narrative/arc-builder";

export default function NarrativePage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        NARRATIVE ARC
      </h1>
      <ArcBuilder />
    </div>
  );
}
