"use client";

import { BudgetView } from "@/components/finance/budget-view";

export default function FinancePage() {
  return (
    <div>
      <h1 className="font-display text-display tracking-wide text-frost mb-6">
        FINANCE
      </h1>
      <BudgetView />
    </div>
  );
}
