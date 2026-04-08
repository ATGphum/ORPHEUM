"use client";

import { OperationsBoard } from "@/components/operations/operations-board";

export default function OperationsPage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        OPERATIONS
      </h1>
      <OperationsBoard />
    </div>
  );
}
