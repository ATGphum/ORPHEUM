"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m } from "framer-motion";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/enums";

interface NavItem {
  href: string;
  label: string;
  shortLabel: string;
}

const ALL_NAV_ITEMS: NavItem[] = [
  { href: "/atlas", label: "Campus Atlas", shortLabel: "ATL" },
  { href: "/collection", label: "Collection", shortLabel: "COL" },
  { href: "/spaces", label: "Room Planner", shortLabel: "SPC" },
  { href: "/narrative", label: "Narrative", shortLabel: "NAR" },
  { href: "/program", label: "Program", shortLabel: "PRG" },
  { href: "/operations", label: "Operations", shortLabel: "OPS" },
  { href: "/finance", label: "Finance", shortLabel: "FIN" },
  { href: "/compliance", label: "Compliance", shortLabel: "CMP" },
  { href: "/simulate", label: "Simulate", shortLabel: "SIM" },
  { href: "/postmortem", label: "Postmortem", shortLabel: "PST" },
  { href: "/settings", label: "Settings", shortLabel: "SET" },
];

// Role-based nav ordering: prioritized routes come first
const ROLE_NAV_ORDER: Record<Role, string[]> = {
  creativeDirector: ["/narrative", "/collection", "/atlas", "/program"],
  headCurator: ["/collection", "/spaces", "/atlas", "/narrative"],
  operationsProducer: ["/operations", "/program", "/spaces", "/finance"],
  accessibilityLead: ["/compliance", "/spaces", "/atlas", "/operations"],
  executiveDirector: ["/atlas", "/finance", "/operations", "/compliance"],
};

function getOrderedNavItems(role: Role): NavItem[] {
  const priority = ROLE_NAV_ORDER[role];
  const prioritized = priority
    .map((href) => ALL_NAV_ITEMS.find((item) => item.href === href))
    .filter(Boolean) as NavItem[];
  const rest = ALL_NAV_ITEMS.filter(
    (item) => !priority.includes(item.href),
  );
  return [...prioritized, ...rest];
}

export function Sidebar() {
  const pathname = usePathname();
  const sidebarOpen = useStore((s) => s.sidebarOpen);
  const activeRole = useStore((s) => s.activeRole);
  const items = getOrderedNavItems(activeRole);

  return (
    <m.aside
      className={cn(
        "fixed left-0 top-14 bottom-0 z-40 flex flex-col border-r border-ash/30 bg-void/90 backdrop-blur-xl transition-[width] duration-200",
        sidebarOpen ? "w-56" : "w-14",
      )}
    >
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <ul className="space-y-0.5">
          {items.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-2.5 py-2 text-caption transition-colors focus-ring",
                    isActive
                      ? "bg-ember/10 text-ember border border-ember/20"
                      : "text-smoke hover:text-frost hover:bg-slate-glass/50 border border-transparent",
                  )}
                >
                  <span className="font-mono text-micro w-8 shrink-0 text-center">
                    {item.shortLabel}
                  </span>
                  {sidebarOpen && (
                    <span className="truncate">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </m.aside>
  );
}
