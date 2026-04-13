"use client";

import { TESTIMONIALS } from "@/lib/data";
import { SectionTag } from "@/components/ui/SectionTag";

export function Testimonials() {
  return (
    <section
      id="clients"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Clients</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            Trusted By <span className="text-cyan">Builders & Brands</span>
          </h2>
        </div>

        <div
          data-reveal
          data-reveal-stagger
          className="mt-14 grid gap-8 md:grid-cols-3"
        >
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.name}
              className="glass glass-hover flex h-full flex-col rounded-2xl border border-cyan-border p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-cyan to-brand-blue font-orbitron text-lg font-bold text-background-primary">
                  {t.initial}
                </span>
                <div>
                  <cite className="not-italic font-inter font-semibold text-white">
                    {t.name}
                  </cite>
                  <p className="font-inter text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
              <div className="mt-3 text-cyan" aria-label={`${t.stars} stars`}>
                {Array.from({ length: t.stars }).map((_, i) => (
                  <i key={i} className="fa-solid fa-star mr-0.5 text-sm" />
                ))}
              </div>
              <p className="mt-4 flex-1 font-inter text-sm leading-relaxed text-gray-400">
                &ldquo;{t.text}&rdquo;
              </p>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
