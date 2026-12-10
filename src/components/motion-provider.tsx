"use client";

import type { ReactNode } from "react";
import { useEffectsEnabled } from "@/components/use-effects-enabled";
import {
  domMax,
  LazyMotion,
  m,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

type MotionProviderProps = {
  children: ReactNode;
};

function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.22,
  });

  if (reduceMotion) return null;

  return (
    <m.div
      className="scroll-progress"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

export function MotionProvider({ children }: MotionProviderProps) {
  const effectsEnabled = useEffectsEnabled();

  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        {effectsEnabled && <ScrollProgress />}
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
