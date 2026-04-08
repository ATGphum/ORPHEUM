"use client";

import { CampusMap } from "@/components/atlas/campus-map";

export default function AtlasPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        CAMPUS ATLAS
      </h1>
      <CampusMap />
    </div>
  );
}
