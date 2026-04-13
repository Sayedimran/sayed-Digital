"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navScrollEffect } from "@/lib/animations";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#clients", label: "Clients" },
] as const;

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const el = navRef.current;
    if (!el) return undefined;
    return navScrollEffect(el);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.replace("#", ""));
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActive(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section) obs.observe(section);
    });

    return () => obs.disconnect();
  }, []);

  return (
    <header
      ref={navRef}
      className="fixed top-0 z-50 h-16 w-full border-b border-cyan-border bg-[rgba(5,5,5,0.7)] backdrop-blur-xl transition-colors duration-300"
    >
      <nav className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#top"
          className="flex items-center gap-2"
          data-cursor-hover
        >
          <Image
            src="/images/logo.png"
            alt="AS logo"
            width={40}
            height={40}
            className="h-9 w-9"
            priority
          />
          <span className="bg-gradient-to-r from-white to-cyan bg-clip-text font-orbitron text-sm font-bold uppercase tracking-[0.2em] text-transparent sm:text-base">
            ABU SAYED
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "group relative font-inter text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 transition-colors hover:text-cyan",
                  active === l.href && "text-cyan"
                )}
                data-cursor-hover
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-cyan transition-transform duration-300 group-hover:scale-x-100",
                    active === l.href && "scale-x-100"
                  )}
                />
              </Link>
            </li>
          ))}
          <li>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex rounded-lg bg-gradient-to-r from-cyan to-brand-blue px-5 py-2 font-inter text-xs font-bold uppercase tracking-widest text-background-primary shadow-glow-btn transition-shadow hover:shadow-[0_0_40px_rgba(0,229,255,0.35)]"
              data-cursor-hover
            >
              Hire Me
            </motion.a>
          </li>
        </ul>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-border text-cyan lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          data-cursor-hover
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"} text-lg`} />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-cyan-border bg-background-primary/95 backdrop-blur-xl lg:hidden"
          >
            <motion.ul
              className="flex flex-col gap-1 px-4 py-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: { staggerChildren: 0.06, delayChildren: 0.05 },
                },
              }}
            >
              {LINKS.map((l) => (
                <motion.li
                  key={l.href}
                  variants={{
                    hidden: { opacity: 0, x: -12 },
                    show: { opacity: 1, x: 0 },
                  }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-inter text-sm uppercase tracking-widest text-gray-300 hover:text-cyan"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -12 },
                  show: { opacity: 1, x: 0 },
                }}
              >
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-lg bg-gradient-to-r from-cyan to-brand-blue py-3 text-center font-inter text-sm font-bold uppercase tracking-widest text-background-primary"
                >
                  Hire Me
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
