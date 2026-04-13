"use client";

import { useEffect, useRef } from "react";
import { particlesInit } from "@/lib/animations";

export function ParticleBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    return particlesInit(canvas);
  }, []);

  return (
    <canvas
      ref={ref}
      className="pointer-events-auto absolute inset-0 z-0 h-full w-full"
      aria-hidden
    />
  );
}
