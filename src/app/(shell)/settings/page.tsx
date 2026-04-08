"use client";

import { SettingsPanel } from "@/components/settings/settings-panel";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        SETTINGS
      </h1>
      <SettingsPanel />
    </div>
  );
}
