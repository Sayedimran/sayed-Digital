"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export type StatCardProps = HTMLMotionProps<"div"> & {
  value: string;
  label: string;
};

export function StatCard({
  value,
  label,
  className,
  ...props
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "glass glass-hover rounded-xl border-t-2 border-cyan px-5 py-4 will-change-transform",
        className
      )}
      {...props}
    >
      <p className="font-orbitron text-2xl font-black text-cyan md:text-3xl">
        {value}
      </p>
      <p className="mt-1 font-inter text-xs uppercase tracking-widest text-gray-400">
        {label}
      </p>
    </motion.div>
  );
}
