"use client";

import { useEffect, type ReactNode } from "react";
import { hydrateStore } from "@/store";
import { useStore } from "@/store";
import { LazyMotion, domAnimation } from "framer-motion";

export function Providers({ children }: { children: ReactNode }) {
  const reducedMotion = useStore((s) => s.reducedMotion);

  useEffect(() => {
    hydrateStore();
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      document.documentElement.classList.add("reduce-motion");
    } else {
      document.documentElement.classList.remove("reduce-motion");
    }
  }, [reducedMotion]);

  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
