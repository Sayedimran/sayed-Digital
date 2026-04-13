import { cn } from "@/lib/utils";

export function SectionTag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mb-4 inline-block font-orbitron text-xs font-bold uppercase tracking-[0.35em] text-cyan",
        className
      )}
    >
      {children}
    </span>
  );
}
