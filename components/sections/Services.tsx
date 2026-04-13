"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { SERVICES } from "@/lib/data";
import { GlowCard } from "@/components/ui/GlowCard";
import { SectionTag } from "@/components/ui/SectionTag";

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Services</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            Growth Engines I <span className="text-cyan">Run</span>
          </h2>
          <p className="mt-4 font-inter text-gray-400">
            Paid media, ecommerce, and measurement—built to convert and scale.
          </p>
        </div>

        <div
          data-reveal
          data-reveal-stagger
          className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service: s,
}: {
  service: (typeof SERVICES)[number];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const onEnter = () => {
    const root = rootRef.current;
    const img = imgRef.current;
    const line = lineRef.current;
    if (root) {
      gsap.to(root, {
        y: -8,
        boxShadow: "0 0 40px rgba(0,229,255,0.15)",
        duration: 0.35,
        ease: "power2.out",
      });
    }
    if (line) {
      gsap.to(line, { scaleX: 1, duration: 0.35, ease: "power2.out" });
    }
    if (img) {
      gsap.to(img, { scale: 1.05, duration: 0.45, ease: "power2.out" });
    }
  };

  const onLeave = () => {
    const root = rootRef.current;
    const img = imgRef.current;
    const line = lineRef.current;
    if (root) {
      gsap.to(root, {
        y: 0,
        boxShadow: "0 0 0px transparent",
        duration: 0.35,
        ease: "power2.out",
      });
    }
    if (line) {
      gsap.to(line, { scaleX: 0, duration: 0.35, ease: "power2.out" });
    }
    if (img) {
      gsap.to(img, { scale: 1, duration: 0.45, ease: "power2.out" });
    }
  };

  return (
    <GlowCard>
      <div
        ref={rootRef}
        className="flex h-full flex-col will-change-transform"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <div className="relative h-48 w-full overflow-hidden">
          <div
            ref={lineRef}
            className="absolute left-0 top-0 z-20 h-0.5 w-full origin-left scale-x-0 bg-cyan"
          />
          <div ref={imgRef} className="relative h-full w-full will-change-transform">
            <Image
              src={s.photo}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-primary via-background-primary/40 to-cyan-dim mix-blend-multiply" />
          </div>
          <div className="absolute left-4 top-4 z-30 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-border bg-background-secondary/90 text-xl text-cyan shadow-glow-cyan backdrop-blur-md">
            <i className={s.icon} aria-hidden />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-inter text-xl font-bold text-white">{s.title}</h3>
          <p className="mt-3 flex-1 font-inter text-sm leading-relaxed text-gray-400">
            {s.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {s.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-cyan-border bg-background-card px-2.5 py-1 font-inter text-[11px] uppercase tracking-wide text-gray-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
