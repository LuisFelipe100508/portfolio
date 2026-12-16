"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { useSyncExternalStore } from "react";

import {
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "@/lib/preferences-store";

type MotionProviderProps = {
  children: React.ReactNode;
};

export default function MotionProvider({ children }: MotionProviderProps) {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={prefs.motion === "reduce" ? "always" : "user"}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}