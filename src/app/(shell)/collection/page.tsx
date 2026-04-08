"use client";

import { ArtworkGrid } from "@/components/collection/artwork-grid";

export default function CollectionPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        COLLECTION
      </h1>
      <ArtworkGrid />
    </div>
  );
}
