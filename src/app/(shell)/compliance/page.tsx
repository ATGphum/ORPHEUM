"use client";

import { ComplianceDashboard } from "@/components/compliance/compliance-dashboard";

export default function CompliancePage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        COMPLIANCE
      </h1>
      <ComplianceDashboard />
    </div>
  );
}
