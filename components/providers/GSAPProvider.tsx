"use client";

import { useEffect } from "react";
import { scrollReveal } from "@/lib/animations";

export function GSAPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const id = requestAnimationFrame(() => {
      cleanup = scrollReveal(document.body);
    });
    return () => {
      cancelAnimationFrame(id);
      cleanup?.();
    };
  }, []);

  return <>{children}</>;
}
