"use client";

import { cn } from "@/lib/utils";

export function GlowCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-cyan-border bg-background-card will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
