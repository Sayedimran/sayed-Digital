"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SKILLS_DEV, SKILLS_MARKETING, TOOLS } from "@/lib/data";
import { SectionTag } from "@/components/ui/SectionTag";
import { motion } from "framer-motion";

function SkillBars({
  title,
  items,
}: {
  title: string;
  items: typeof SKILLS_MARKETING;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const bars = root.querySelectorAll<HTMLElement>("[data-skill-bar]");
    const ctx = gsap.context(() => {
      bars.forEach((bar, i) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            delay: i * 0.1,
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <div ref={rootRef}>
      <h3 className="mb-6 font-orbitron text-lg font-bold text-white">
        {title}
      </h3>
      <ul className="space-y-5">
        {items.map((skill) => (
          <li key={skill.name}>
            <div className="mb-1 flex items-center justify-between gap-4">
              <span className="font-inter text-sm text-gray-200">
                {skill.name}
              </span>
              <span className="font-orbitron text-sm font-bold text-cyan">
                {skill.pct}%
              </span>
            </div>
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                data-skill-bar
                className="h-full rounded-full bg-gradient-to-r from-brand-blue to-cyan will-change-transform"
                style={{ width: `${skill.pct}%`, transformOrigin: "left center" }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Skills</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            Precision Across <span className="text-cyan">Marketing & Build</span>
          </h2>
        </div>

        <div
          data-reveal
          className="mt-14 grid gap-12 lg:grid-cols-2"
        >
          <SkillBars title="Marketing Skills" items={SKILLS_MARKETING} />
          <SkillBars title="Dev & Design" items={SKILLS_DEV} />
        </div>

        <div data-reveal className="mt-16">
          <h3 className="mb-6 text-center font-orbitron text-lg font-bold text-cyan">
            Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {TOOLS.map((tool) => (
              <motion.span
                key={tool.name}
                whileHover={{ y: -4, scale: 1.03 }}
                className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 font-inter text-sm text-gray-200 will-change-transform"
              >
                <i className={tool.icon} aria-hidden />
                {tool.name}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
