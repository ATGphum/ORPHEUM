"use client";

import { PostmortemView } from "@/components/simulation/postmortem-view";

export default function PostmortemPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        POSTMORTEM
      </h1>
      <PostmortemView />
    </div>
  );
}
