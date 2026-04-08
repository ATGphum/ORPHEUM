"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/store";
import type { Artwork } from "@/types/entities";
import type { ArtworkType, ChapterTag, EmotionalTone } from "@/types/enums";
import { cn } from "@/lib/utils";
import { ArtworkDetail } from "./artwork-detail";

const TYPE_FILTERS: ArtworkType[] = [
  "wall",
  "projection",
  "sculpture",
  "performance",
  "sound",
  "scent",
  "archive",
  "interactive",
];

const TONE_FILTERS: EmotionalTone[] = [
  "contemplative",
  "energetic",
  "unsettling",
  "serene",
  "joyful",
  "melancholic",
  "chaotic",
  "intimate",
  "monumental",
  "dreamlike",
];

export function ArtworkGrid() {
  const scenarioData = useStore((s) => s.scenarioData);
  const [typeFilter, setTypeFilter] = useState<ArtworkType | null>(null);
  const [toneFilter, setToneFilter] = useState<EmotionalTone | null>(null);
  const [chapterFilter, setChapterFilter] = useState<ChapterTag | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "assigned" | "unassigned">("all");
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!scenarioData) return [];
    let works = scenarioData.artworks;
    if (typeFilter) works = works.filter((w) => w.type === typeFilter);
    if (toneFilter) works = works.filter((w) => w.emotionalToneTags.includes(toneFilter));
    if (chapterFilter) works = works.filter((w) => w.chapterTag === chapterFilter);
    if (statusFilter === "assigned") works = works.filter((w) => w.assignedRoomId !== null);
    if (statusFilter === "unassigned") works = works.filter((w) => w.assignedRoomId === null);
    return works;
  }, [scenarioData, typeFilter, toneFilter, chapterFilter, statusFilter]);

  const selectedArtwork = selectedArtworkId
    ? scenarioData?.artworks.find((a) => a.id === selectedArtworkId) ?? null
    : null;
  const selectedArtist = selectedArtwork
    ? scenarioData?.artists.find((a) => a.id === selectedArtwork.artistId) ?? null
    : null;
  const assignedRoom = selectedArtwork?.assignedRoomId
    ? scenarioData?.rooms.find((r) => r.id === selectedArtwork.assignedRoomId) ?? null
    : null;

  if (!scenarioData) {
    return <p className="text-body text-smoke">Select a scenario to browse the collection</p>;
  }

  return (
    <div className="flex gap-6">
      <div className="flex-1">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {/* Status filter */}
          {(["all", "assigned", "unassigned"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "px-2.5 py-1 rounded-md text-micro font-mono transition-colors",
                statusFilter === s
                  ? "bg-ember/10 text-ember border border-ember/20"
                  : "text-smoke border border-ash/20 hover:text-frost",
              )}
            >
              {s}
            </button>
          ))}
          <span className="w-px h-6 bg-ash/30 self-center" />
          {/* Type filter */}
          {TYPE_FILTERS.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(typeFilter === t ? null : t)}
              className={cn(
                "px-2.5 py-1 rounded-md text-micro font-mono transition-colors",
                typeFilter === t
                  ? "bg-violet-haze/10 text-violet-haze border border-violet-haze/20"
                  : "text-smoke border border-ash/20 hover:text-frost",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tone filters */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {TONE_FILTERS.map((t) => (
            <button
              key={t}
              onClick={() => setToneFilter(toneFilter === t ? null : t)}
              className={cn(
                "px-2 py-0.5 rounded-md text-micro transition-colors",
                toneFilter === t
                  ? "bg-slate-glass text-frost"
                  : "text-smoke hover:text-silver",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Count */}
        <p className="text-caption text-smoke mb-4">
          {filtered.length} of {scenarioData.artworks.length} works
        </p>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-3">
          {filtered.map((artwork) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              selected={selectedArtworkId === artwork.id}
              onSelect={setSelectedArtworkId}
            />
          ))}
        </div>
      </div>

      {/* Detail panel */}
      {selectedArtwork && (
        <ArtworkDetail
          artwork={selectedArtwork}
          artist={selectedArtist}
          room={assignedRoom}
          onClose={() => setSelectedArtworkId(null)}
        />
      )}
    </div>
  );
}

function ArtworkCard({
  artwork,
  selected,
  onSelect,
}: {
  artwork: Artwork;
  selected: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(artwork.id)}
      className={cn(
        "text-left p-4 rounded-lg border transition-all duration-200",
        selected
          ? "border-ember/40 bg-ember/5"
          : "border-ash/20 bg-void/80 hover:border-ash/40",
      )}
    >
      {/* Color field representing the artwork */}
      <div
        className="w-full h-20 rounded-md mb-3 opacity-60"
        style={{
          background: `linear-gradient(135deg, ${
            artwork.energyLevel > 3 ? "#F97316" : "#7C3AED"
          }20, ${artwork.energyLevel > 3 ? "#EF4444" : "#3B82F6"}10)`,
        }}
      />

      <h3 className="text-caption text-frost font-medium truncate">
        {artwork.title}
      </h3>
      <p className="text-micro text-smoke mt-1">
        {artwork.type} / energy {artwork.energyLevel}/5
      </p>
      <div className="flex items-center gap-1.5 mt-2">
        <span
          className={cn(
            "text-micro px-1.5 py-0.5 rounded",
            artwork.assignedRoomId
              ? "bg-success/10 text-success"
              : "bg-smoke/10 text-smoke",
          )}
        >
          {artwork.assignedRoomId ? "assigned" : "unassigned"}
        </span>
        <span className="text-micro text-smoke">{artwork.chapterTag}</span>
      </div>
    </button>
  );
}
