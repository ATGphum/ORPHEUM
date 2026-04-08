"use client";

import { useMemo } from "react";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

export function ComplianceDashboard() {
  const scenarioData = useStore((s) => s.scenarioData);

  const metrics = useMemo(() => {
    if (!scenarioData) return null;

    const rooms = scenarioData.rooms;
    const artworks = scenarioData.artworks;

    // Accessibility
    const accessibleRooms = rooms.filter((r) => r.accessibleEntry).length;
    const elevatorRooms = rooms.filter((r) => r.elevatorAccess).length;
    const totalSeating = rooms.reduce((s, r) => s + r.seatingCapacity, 0);
    const artworksWithCaptions = artworks.filter((a) => a.accessibilityAssets.includes("captions")).length;
    const artworksWithTranscripts = artworks.filter((a) => a.accessibilityAssets.includes("transcript")).length;
    const artworksWithLowStim = artworks.filter((a) => a.accessibilityAssets.includes("lowStimVersion")).length;

    // Safety
    const maintenanceRooms = rooms.filter((r) => r.currentCondition === "maintenance").length;
    const lowEvacPriority = rooms.filter((r) => r.evacuationPriority <= 2).length;

    // Conservation
    const highValueWorks = artworks.filter((a) => a.insuranceValue > 50000);
    const humidityRisk = artworks.filter((a) => {
      if (!a.assignedRoomId) return false;
      const room = rooms.find((r) => r.id === a.assignedRoomId);
      if (!room) return false;
      return a.humidityTolerance.max < room.humidityRange.max || a.humidityTolerance.min > room.humidityRange.min;
    }).length;

    return {
      accessibleRooms,
      totalRooms: rooms.length,
      elevatorRooms,
      totalSeating,
      artworksWithCaptions,
      artworksWithTranscripts,
      artworksWithLowStim,
      totalArtworks: artworks.length,
      maintenanceRooms,
      lowEvacPriority,
      highValueWorks: highValueWorks.length,
      humidityRisk,
    };
  }, [scenarioData]);

  if (!scenarioData || !metrics) {
    return <p className="text-body text-smoke">Select a scenario first</p>;
  }

  const accessPct = Math.round((metrics.accessibleRooms / metrics.totalRooms) * 100);
  const captionPct = Math.round((metrics.artworksWithCaptions / metrics.totalArtworks) * 100);

  return (
    <div>
      {/* Accessibility Section */}
      <h2 className="font-display text-heading text-frost mb-4">Accessibility</h2>
      <div className="grid grid-cols-3 gap-4 mb-8">
        <MetricCard
          label="Accessible Rooms"
          value={`${metrics.accessibleRooms}/${metrics.totalRooms}`}
          detail={`${accessPct}% coverage`}
          status={accessPct >= 80 ? "good" : accessPct >= 50 ? "warning" : "danger"}
        />
        <MetricCard
          label="Elevator Access"
          value={`${metrics.elevatorRooms}`}
          detail="rooms with elevator"
          status={metrics.elevatorRooms >= metrics.totalRooms * 0.5 ? "good" : "warning"}
        />
        <MetricCard
          label="Total Seating"
          value={`${metrics.totalSeating}`}
          detail="seats across all rooms"
          status={metrics.totalSeating >= 100 ? "good" : "warning"}
        />
        <MetricCard
          label="Captions"
          value={`${metrics.artworksWithCaptions}`}
          detail={`${captionPct}% of works`}
          status={captionPct >= 60 ? "good" : captionPct >= 30 ? "warning" : "danger"}
        />
        <MetricCard
          label="Transcripts"
          value={`${metrics.artworksWithTranscripts}`}
          detail="works with transcripts"
          status={metrics.artworksWithTranscripts > 5 ? "good" : "warning"}
        />
        <MetricCard
          label="Low-Stim Options"
          value={`${metrics.artworksWithLowStim}`}
          detail="works with low-stim versions"
          status={metrics.artworksWithLowStim > 3 ? "good" : "warning"}
        />
      </div>

      {/* Safety & Conservation */}
      <h2 className="font-display text-heading text-frost mb-4">Safety & Conservation</h2>
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          label="Rooms Under Maintenance"
          value={`${metrics.maintenanceRooms}`}
          detail={metrics.maintenanceRooms > 0 ? "affects accessible routes" : "all rooms operational"}
          status={metrics.maintenanceRooms === 0 ? "good" : "danger"}
        />
        <MetricCard
          label="Evacuation Priority Rooms"
          value={`${metrics.lowEvacPriority}`}
          detail="high-priority evacuation zones"
          status="neutral"
        />
        <MetricCard
          label="High-Value Works"
          value={`${metrics.highValueWorks}`}
          detail="works with insurance > $50k"
          status="neutral"
        />
        <MetricCard
          label="Humidity Risk"
          value={`${metrics.humidityRisk}`}
          detail="works in incompatible humidity"
          status={metrics.humidityRisk === 0 ? "good" : "danger"}
        />
      </div>
    </div>
  );
}

function MetricCard({
  label,
  value,
  detail,
  status,
}: {
  label: string;
  value: string;
  detail: string;
  status: "good" | "warning" | "danger" | "neutral";
}) {
  return (
    <div className="p-4 rounded-lg border border-ash/20 bg-void/80">
      <p className="text-micro text-smoke mb-1">{label}</p>
      <p
        className={cn(
          "font-mono text-heading",
          status === "good" ? "text-success" :
          status === "warning" ? "text-caution" :
          status === "danger" ? "text-danger" :
          "text-frost",
        )}
      >
        {value}
      </p>
      <p className="text-micro text-smoke mt-1">{detail}</p>
    </div>
  );
}
