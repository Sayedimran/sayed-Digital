"use client";

import { PROCESS_STEPS } from "@/lib/data";
import { SectionTag } from "@/components/ui/SectionTag";

export function Process() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Process</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            How I <span className="text-cyan">Deliver</span>
          </h2>
        </div>

        <div
          data-reveal
          data-reveal-stagger
          className="mt-14 overflow-x-auto pb-4"
        >
          <div className="flex min-w-[720px] items-stretch gap-4 md:min-w-0 md:justify-between">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.title}
                className="relative flex flex-1 flex-col rounded-2xl border border-cyan-border bg-background-card p-5"
              >
                <span className="font-orbitron text-sm font-black text-cyan">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-orbitron text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 font-inter text-sm leading-relaxed text-gray-400">
                  {step.description}
                </p>
                {i < PROCESS_STEPS.length - 1 ? (
                  <span
                    className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-cyan md:block"
                    aria-hidden
                  >
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
