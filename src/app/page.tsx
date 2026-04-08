"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useStore } from "@/store";
import { ROLE_CONFIG, type Role } from "@/types/enums";
import { cn } from "@/lib/utils";

type LandingPhase = "intro" | "scenarios" | "roles";

const SCENARIOS = [
  {
    id: "midnight-bloom",
    name: "Midnight Bloom",
    tagline: "A dreamscape in fragrance and light",
    color: "#7C3AED",
    difficulty: "Gentle",
    description:
      "Soft projections, scent works, paper installations, and quiet performances in a dreamlike field of pavilions.",
  },
  {
    id: "machine-cathedral",
    name: "Machine Cathedral",
    tagline: "Steel, sound, and spectacle",
    color: "#F97316",
    difficulty: "Demanding",
    description:
      "Brutalist kinetic sculptures, thunderous sound pieces, heavy rigging, and timed lighting programs.",
  },
  {
    id: "salt-memory",
    name: "Salt Memory",
    tagline: "Tides of remembrance",
    color: "#3B82F6",
    difficulty: "Moderate",
    description:
      "Oral histories, video rooms, salt-sensitive materials, and meditative oceanic pacing.",
  },
];

const ROLES_LIST = Object.entries(ROLE_CONFIG) as [
  Role,
  (typeof ROLE_CONFIG)[Role],
][];

export default function LandingPage() {
  const router = useRouter();
  const loadScenario = useStore((s) => s.loadScenario);
  const setRole = useStore((s) => s.setRole);
  const activeScenarioId = useStore((s) => s.activeScenarioId);
  const reducedMotion = useStore((s) => s.reducedMotion);

  const [phase, setPhase] = useState<LandingPhase>(
    activeScenarioId ? "scenarios" : "intro",
  );
  const [selectedScenario, setSelectedScenario] = useState<string | null>(null);

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const };

  async function handleSelectScenario(scenarioId: string) {
    setSelectedScenario(scenarioId);

    try {
      const { loadScenarioAsync } = await import("@/data/scenarios");
      const data = await loadScenarioAsync(scenarioId);
      if (data) {
        loadScenario(data);
      }
    } catch {
      // Scenario data not yet available
    }
    setPhase("roles");
  }

  function handleSelectRole(role: Role) {
    setRole(role);
    const config = ROLE_CONFIG[role];
    router.push(config.defaultRoute);
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-obsidian">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-deep-violet/20 blur-3xl animate-breathe" />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-violet-haze/10 blur-3xl animate-breathe"
          style={{ animationDelay: "3s" }}
        />
      </div>

      {/* Grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <AnimatePresence mode="wait">
        {/* Phase: Intro */}
        {phase === "intro" && (
          <m.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={transition}
            className="relative z-10 flex flex-col items-center text-center px-8"
          >
            <m.h1
              className="font-display text-hero tracking-[0.2em] uppercase text-frost"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.2 }}
            >
              ORPHEUM
            </m.h1>
            <m.p
              className="mt-4 text-subhead text-smoke max-w-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 0.5 }}
            >
              Exhibition Operating System
            </m.p>
            <m.div
              className="mt-2 w-24 h-px bg-ash"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ ...transition, delay: 0.7 }}
            />
            <m.button
              onClick={() => setPhase("scenarios")}
              className="mt-12 px-8 py-3 rounded-md border border-ash/50 text-body text-silver hover:text-frost hover:border-frost/50 transition-colors focus-ring"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 1 }}
            >
              Enter
            </m.button>
          </m.div>
        )}

        {/* Phase: Scenario Selection */}
        {phase === "scenarios" && (
          <m.div
            key="scenarios"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="relative z-10 flex flex-col items-center px-8 w-full max-w-4xl"
          >
            <m.p
              className="font-display text-caption tracking-[0.3em] uppercase text-smoke mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 0.1 }}
            >
              Select Scenario
            </m.p>
            <m.h2
              className="font-display text-display tracking-wider text-frost mb-12"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.2 }}
            >
              Choose Your Exhibition
            </m.h2>

            <div className="grid grid-cols-3 gap-6 w-full">
              {SCENARIOS.map((scenario, i) => (
                <m.button
                  key={scenario.id}
                  onClick={() => handleSelectScenario(scenario.id)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...transition, delay: 0.3 + i * 0.1 }}
                  className={cn(
                    "group relative text-left p-6 rounded-lg border bg-void/80 backdrop-blur-xl transition-all duration-300 focus-ring",
                    selectedScenario === scenario.id
                      ? "border-frost/30"
                      : "border-ash/20 hover:border-ash/50",
                  )}
                >
                  {/* Color accent bar */}
                  <div
                    className="absolute top-0 left-6 right-6 h-px transition-opacity duration-300 group-hover:opacity-100 opacity-50"
                    style={{ backgroundColor: scenario.color }}
                  />

                  <span
                    className="inline-block text-micro font-mono px-2 py-0.5 rounded-md mb-4"
                    style={{
                      backgroundColor: scenario.color + "15",
                      color: scenario.color,
                    }}
                  >
                    {scenario.difficulty}
                  </span>

                  <h3 className="font-display text-heading tracking-wide text-frost mb-1">
                    {scenario.name}
                  </h3>
                  <p className="text-caption text-smoke italic mb-4">
                    {scenario.tagline}
                  </p>
                  <p className="text-caption text-silver leading-relaxed">
                    {scenario.description}
                  </p>
                </m.button>
              ))}
            </div>
          </m.div>
        )}

        {/* Phase: Role Selection */}
        {phase === "roles" && (
          <m.div
            key="roles"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="relative z-10 flex flex-col items-center px-8 w-full max-w-3xl"
          >
            <m.p
              className="font-display text-caption tracking-[0.3em] uppercase text-smoke mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 0.1 }}
            >
              {SCENARIOS.find((s) => s.id === selectedScenario)?.name ??
                "Exhibition"}
            </m.p>
            <m.h2
              className="font-display text-display tracking-wider text-frost mb-12"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transition, delay: 0.2 }}
            >
              Choose Your Role
            </m.h2>

            <div className="grid grid-cols-1 gap-3 w-full max-w-lg">
              {ROLES_LIST.map(([roleId, config], i) => (
                <m.button
                  key={roleId}
                  onClick={() => handleSelectRole(roleId)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ ...transition, delay: 0.3 + i * 0.06 }}
                  className="group flex items-center justify-between p-4 rounded-lg border border-ash/20 bg-void/80 backdrop-blur-xl hover:border-ash/50 transition-all duration-200 focus-ring"
                >
                  <span className="font-display text-subhead text-frost tracking-wide">
                    {config.label}
                  </span>
                  <span className="text-micro font-mono text-smoke group-hover:text-ember transition-colors">
                    {config.defaultRoute}
                  </span>
                </m.button>
              ))}
            </div>

            <m.button
              onClick={() => setPhase("scenarios")}
              className="mt-8 text-caption text-smoke hover:text-frost transition-colors"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...transition, delay: 0.8 }}
            >
              Back to scenarios
            </m.button>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
