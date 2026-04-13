"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function AnimatedText({
  phrases,
  className,
}: {
  phrases: readonly string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  const full = phrases[index] ?? "";

  useEffect(() => {
    const speed = deleting ? 40 : 85;
    const t = window.setTimeout(() => {
      if (!deleting) {
        if (display.length < full.length) {
          setDisplay(full.slice(0, display.length + 1));
        } else {
          window.setTimeout(() => setDeleting(true), 1600);
        }
      } else if (display.length > 0) {
        setDisplay(full.slice(0, display.length - 1));
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }
    }, speed);
    return () => window.clearTimeout(t);
  }, [display, deleting, full, phrases.length]);

  return (
    <span className={cn("font-orbitron", className)}>
      {display}
      <span className="animate-blink text-cyan">|</span>
    </span>
  );
}
