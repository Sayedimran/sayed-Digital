"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { heroReveal } from "@/lib/animations";
import {
  IMAGE_URLS,
  PERSON,
  STATS,
  TECH_BADGES,
  TYPEWRITER_ROLES,
} from "@/lib/data";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { StatCard } from "@/components/ui/StatCard";

const NAME = "ABU SAYED";

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const cleanup = heroReveal(rootRef);
    return () => cleanup?.();
  }, []);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-24"
    >
      <div className="absolute inset-0 grid-bg opacity-80" />
      <div className="absolute inset-0 z-0 min-h-[100svh]">
        <ParticleBackground />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-2">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-glow bg-cyan-dim px-4 py-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
              <span className="font-inter text-xs font-bold uppercase tracking-[0.25em] text-cyan">
                Available for New Projects
              </span>
            </div>

            <p
              data-hero-welcome
              className="mb-3 text-sm uppercase tracking-[0.4em] text-gray-400"
            >
              Welcome to my world
            </p>

            <p
              data-hero-hi
              className="font-inter text-2xl text-gray-200"
            >
              Hi, I&apos;m
            </p>

            <h1
              data-hero-name
              className="mt-2 font-orbitron  text-6xl font-black text-white md:text-8xl"
              style={{
                textShadow: "0 0 40px rgba(0,229,255,0.25)",
                willChange: "transform",
              }}
            >
             ABU <br /> SAYED
            </h1>

            <div
              data-hero-role-badge
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-border bg-cyan-dim px-4 py-2"
            >
              <span className="font-inter text-sm text-gray-300">
                I&apos;m a
              </span>
              <AnimatedText
                phrases={TYPEWRITER_ROLES}
                className="text-sm font-bold text-white md:text-base"
              />
            </div>

            <p
              data-hero-desc
              className="mt-6 max-w-[490px] font-inter leading-relaxed text-gray-400"
            >
              {PERSON.heroDescription}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {TECH_BADGES.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-cyan-border bg-background-card px-3 py-1 font-inter text-xs text-gray-300"
                >
                  {b}
                </span>
              ))}
            </div>

            <div
              data-hero-buttons
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-brand-blue px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider text-background-primary shadow-glow-btn transition-shadow hover:shadow-[0_0_40px_rgba(0,229,255,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:w-auto"
              >
                <i className="fa-solid fa-bolt" />
                Hire Me Now
              </motion.a>

              <div
                className="relative"
                onMouseEnter={() => setCvOpen(true)}
                onMouseLeave={() => setCvOpen(false)}
              >
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-border bg-background-card px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider text-cyan transition-colors hover:bg-cyan-dim sm:w-auto"
                  data-cursor-hover
                >
                  Download CV
                  <i className="fa-solid fa-chevron-down text-xs" />
                </button>
                {cvOpen ? (
                  <div className="absolute left-0 top-full z-20 mt-2 min-w-[220px] rounded-xl border border-cyan-border bg-background-secondary py-2 shadow-glow-cyan">
                    <a
                      href="/images/resume.pdf"
                      download
                      className="block px-4 py-2 font-inter text-sm text-gray-200 hover:bg-cyan-dim hover:text-cyan"
                    >
                      Download PDF
                    </a>
                    <a
                      href="/images/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="block px-4 py-2 font-inter text-sm text-gray-200 hover:bg-cyan-dim hover:text-cyan"
                    >
                      View Online
                    </a>
                    <a
                      href={`${PERSON.whatsappLink}?text=${encodeURIComponent("Hi Abu Sayed, I'd like to request your CV.")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="block px-4 py-2 font-inter text-sm text-gray-200 hover:bg-cyan-dim hover:text-cyan"
                    >
                      Request via WhatsApp
                    </a>
                  </div>
                ) : null}
              </div>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-border bg-transparent px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider text-cyan transition-colors hover:border-cyan-borderHover hover:bg-cyan-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:w-auto"
              >
                View Projects
                <span aria-hidden>→</span>
              </motion.a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {STATS.map((s) => (
                <StatCard
                  key={s.label}
                  data-hero-stat=""
                  value={s.value}
                  label={s.label}
                />
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              data-hero-photo
              className="relative mx-auto will-change-transform"
            >
              <div className="pointer-events-none absolute inset-0 -z-10 scale-110 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.22),transparent_55%)] blur-2xl" />
              <div
                data-hero-photo-float
                className="relative overflow-hidden rounded-2xl border border-cyan-glow shadow-glow-cyan will-change-transform"
              >
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/3 bg-gradient-to-t from-background-primary to-transparent" />
                <Image
                  src={IMAGE_URLS.hero}
                  alt="Md. Abu Sayed — professional portrait"
                  width={640}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full object-cover"
                />
                {/* Replace with actual photo: /images/hero.png */}
              </div>
            </div>

            <div
              data-hero-float-card
              className="glass absolute left-0 top-[8%] z-20 max-w-[160px] rounded-xl p-3 sm:max-w-[180px]"
            >
              <p className="font-orbitron text-lg font-bold text-cyan">CTR ↑45%</p>
              <p className="font-inter text-xs text-gray-400">Facebook Ads</p>
            </div>
            <div
              data-hero-float-card
              className="glass absolute right-0 top-[38%] z-20 max-w-[160px] rounded-xl p-3 sm:max-w-[180px]"
            >
              <p className="font-orbitron text-lg font-bold text-cyan">3.2x ROAS</p>
              <p className="font-inter text-xs text-gray-400">Google Ads</p>
            </div>
            <div
              data-hero-float-card
              className="glass absolute bottom-[6%] left-[5%] z-20 max-w-[160px] rounded-xl p-3 sm:max-w-[180px]"
            >
              <p className="font-orbitron text-lg font-bold text-cyan">50K+ Reach</p>
              <p className="font-inter text-xs text-gray-400">Monthly</p>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-16 flex flex-col items-center justify-center gap-2 text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <span className="font-orbitron text-[10px] uppercase tracking-[0.5em]">
            Scroll
          </span>
          <span className="flex h-10 w-px overflow-hidden rounded-full bg-gradient-to-b from-cyan to-transparent">
            <motion.span
              className="block h-1/2 w-full bg-cyan"
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
