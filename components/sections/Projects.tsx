"use client";

import { PROJECTS } from "@/lib/data";
import { SectionTag } from "@/components/ui/SectionTag";
import { cardHoverGlow } from "@/lib/animations";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Projects</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            Selected <span className="text-cyan">Outcomes</span>
          </h2>
          <p className="mt-4 font-inter text-gray-400">
            Real campaigns and builds—structured for clarity and results.
          </p>
        </div>

        <div
          data-reveal
          data-reveal-stagger
          className="mt-14 grid gap-8 md:grid-cols-2"
        >
          {PROJECTS.map((p) => (
            <article
              key={p.title}
              className={`relative overflow-hidden rounded-2xl border border-cyan-border bg-gradient-to-br p-8 shadow-lg ${p.gradient} will-change-transform`}
              onMouseEnter={(e) => cardHoverGlow(e.currentTarget).enter()}
              onMouseLeave={(e) => cardHoverGlow(e.currentTarget).leave()}
            >
              <div className="absolute inset-0 bg-background-primary/20 backdrop-blur-[2px]" />
              <div className="relative z-10">
                <span className="text-4xl" aria-hidden>
                  {p.emoji}
                </span>
                <p className="mt-3 font-inter text-xs uppercase tracking-widest text-cyan/90">
                  {p.type}
                </p>
                <h3 className="mt-2 font-orbitron text-2xl font-bold text-white">
                  {p.title}
                </h3>
                <p className="mt-4 font-inter text-sm leading-relaxed text-gray-200/90">
                  {p.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-border bg-background-card/80 px-4 py-2 font-inter text-sm text-cyan">
                  <i className={p.resultIcon} aria-hidden />
                  {p.result}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
