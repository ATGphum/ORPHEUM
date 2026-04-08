"use client";

import type { Artwork, Artist, Room } from "@/types/entities";
import { CHAPTER_LABELS } from "@/types/enums";
import { cn } from "@/lib/utils";

interface ArtworkDetailProps {
  artwork: Artwork;
  artist: Artist | null;
  room: Room | null;
  onClose: () => void;
}

function Row({ label, value, warn }: { label: string; value: string | number; warn?: boolean }) {
  return (
    <div className="flex justify-between py-1 border-b border-ash/10">
      <span className="text-caption text-smoke">{label}</span>
      <span className={cn("text-caption font-mono", warn ? "text-caution" : "text-silver")}>
        {value}
      </span>
    </div>
  );
}

export function ArtworkDetail({ artwork, artist, room, onClose }: ArtworkDetailProps) {
  return (
    <div className="w-80 shrink-0 bg-void/90 backdrop-blur-xl border border-ash/20 rounded-lg p-4 overflow-y-auto max-h-[calc(100vh-12rem)]">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-micro text-smoke font-mono uppercase tracking-wider">
            {artwork.type}
          </p>
          <h3 className="font-display text-heading text-frost mt-1">
            {artwork.title}
          </h3>
          {artist && (
            <p className="text-caption text-silver mt-1">{artist.name}</p>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-md text-smoke hover:text-frost hover:bg-slate-glass/50 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Emotional Metadata */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {artwork.emotionalToneTags.map((tone) => (
          <span key={tone} className="text-micro px-2 py-0.5 rounded-md bg-violet-haze/10 text-violet-haze">
            {tone}
          </span>
        ))}
        <span className="text-micro px-2 py-0.5 rounded-md bg-slate-glass text-silver">
          {CHAPTER_LABELS[artwork.chapterTag]}
        </span>
      </div>

      {/* Assignment status */}
      <div className="mb-4 p-2 rounded-md border border-ash/20">
        {room ? (
          <div>
            <span className="text-micro text-success">Assigned to</span>
            <p className="text-caption text-frost">{room.name}</p>
          </div>
        ) : (
          <span className="text-micro text-smoke">Unassigned</span>
        )}
      </div>

      {/* Physical Requirements */}
      <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2">
        Requirements
      </h4>
      <div className="space-y-0">
        <Row label="Floor Area" value={`${artwork.floorAreaRequired}m²`} />
        <Row label="Wall Space" value={`${artwork.wallSpaceRequired}m²`} />
        <Row label="Min Ceiling" value={`${artwork.minCeilingHeight}m`} />
        <Row label="Rigging" value={`${artwork.riggingRequired} pts`} />
        <Row label="Power" value={`${artwork.powerRequiredKw}kW`} />
        <Row label="Crew" value={artwork.crewRequired} />
        <Row label="Install" value={`${artwork.installHours}h`} />
      </div>

      {/* Environmental Tolerances */}
      <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
        Environment
      </h4>
      <div className="space-y-0">
        <Row label="Light" value={`${artwork.preferredLightLevel.min}-${artwork.preferredLightLevel.max} lux`} />
        <Row label="Humidity" value={`${artwork.humidityTolerance.min}-${artwork.humidityTolerance.max}%`} />
        <Row label="Temperature" value={`${artwork.temperatureTolerance.min}-${artwork.temperatureTolerance.max}°C`} />
        <Row label="Noise Tolerance" value={`${artwork.maxNoiseTolerance}/10`} />
        <Row label="Emits Noise" value={`${artwork.emitsNoiseLevel}/10`} warn={artwork.emitsNoiseLevel > 5} />
        <Row label="Emits Scent" value={`${artwork.emitsScentLevel}/10`} warn={artwork.emitsScentLevel > 3} />
        <Row label="Security" value={`${artwork.securityLevelNeeded}/5`} />
        <Row label="Insurance" value={`$${artwork.insuranceValue.toLocaleString()}`} />
      </div>

      {/* Accessibility Assets */}
      {artwork.accessibilityAssets.length > 0 && (
        <>
          <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
            Accessibility
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {artwork.accessibilityAssets.map((asset) => (
              <span key={asset} className="text-micro px-2 py-0.5 rounded-md bg-success/10 text-success">
                {asset}
              </span>
            ))}
          </div>
        </>
      )}

      {/* Artist Info */}
      {artist && (
        <>
          <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
            Artist
          </h4>
          <p className="text-caption text-silver">{artist.bio}</p>
          {artist.sensitivityFlags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {artist.sensitivityFlags.map((flag) => (
                <span key={flag} className="text-micro px-2 py-0.5 rounded-md bg-caution/10 text-caution">
                  {flag}
                </span>
              ))}
            </div>
          )}
        </>
      )}

      {/* Themes */}
      <h4 className="text-micro text-smoke font-mono uppercase tracking-wider mb-2 mt-4">
        Themes
      </h4>
      <div className="flex flex-wrap gap-1.5">
        {artwork.themeTags.map((tag) => (
          <span key={tag} className="text-micro px-2 py-0.5 rounded-md bg-slate-glass text-smoke">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
