"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost";

export interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider transition-shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan";

  const styles: Record<ButtonVariant, string> = {
    primary:
      "bg-gradient-to-r from-cyan to-brand-blue text-background-primary shadow-glow-btn hover:shadow-[0_0_40px_rgba(0,229,255,0.35)]",
    outline:
      "border border-cyan-border bg-transparent text-cyan hover:border-cyan-borderHover hover:bg-cyan-dim",
    ghost: "bg-transparent text-gray-300 hover:text-cyan",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(base, styles[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
