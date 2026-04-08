"use client";

import { useEffect } from "react";
import { useStore } from "@/store";
import { computeAllScores } from "@/lib/scoring";

/**
 * Reactively computes scores whenever scenario data changes.
 * Renders nothing — just a side-effect hook.
 */
export function ScoreProvider() {
  const scenarioData = useStore((s) => s.scenarioData);
  const scores = useStore((s) => s.scores);
  const setScores = useStore((s) => s.setScores);

  useEffect(() => {
    if (!scenarioData) return;
    const newScores = computeAllScores(scenarioData, scores);
    setScores(newScores);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenarioData, setScores]);

  return null;
}
