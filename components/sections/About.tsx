"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ABOUT_BIO,
  ABOUT_HIGHLIGHTS,
  IMAGE_URLS,
  PERSON,
} from "@/lib/data";
import { SectionTag } from "@/components/ui/SectionTag";

export function About() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div
        data-reveal
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
            <div className="relative overflow-hidden rounded-2xl border border-cyan-glow shadow-glow-cyan">
              <Image
                src={IMAGE_URLS.about}
                alt="Md. Abu Sayed — about"
                width={640}
                height={720}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-auto w-full object-cover"
              />
              {/* Replace with actual photo: /images/about.png */}
            </div>
            <div className="absolute -bottom-4 -right-2 rounded-xl bg-gradient-to-r from-cyan to-brand-blue px-4 py-3 shadow-glow-btn sm:-right-4">
              <p className="font-orbitron text-2xl font-black text-background-primary">
                1+
              </p>
              <p className="font-inter text-xs font-semibold uppercase tracking-wider text-background-primary/90">
                Years in Marketing
              </p>
            </div>
          </div>

          <div>
            <SectionTag>About Me</SectionTag>
            <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl lg:text-5xl">
              Passionate About{" "}
              <em className="not-italic text-cyan">Digital Growth</em>
            </h2>
            <div className="mt-6 space-y-4 font-inter text-gray-400">
              {ABOUT_BIO.map((p) => (
                <p key={p.slice(0, 24)} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -4 }}
                  className="glass glass-hover flex items-start gap-3 rounded-xl border border-cyan-border p-4 will-change-transform"
                >
                  <span className="mt-0.5 text-cyan">
                    <i className="fa-solid fa-check" />
                  </span>
                  <span className="font-inter text-sm text-gray-200">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
                className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-cyan to-brand-blue px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider text-background-primary shadow-glow-btn hover:shadow-[0_0_40px_rgba(0,229,255,0.35)] sm:w-auto"
              >
                Work With Me
              </motion.a>
              <motion.a
                href="/images/resume.pdf"
                download
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                data-cursor-hover
                className="inline-flex w-full items-center justify-center rounded-lg border border-cyan-border px-5 py-2.5 font-inter text-sm font-semibold uppercase tracking-wider text-cyan hover:bg-cyan-dim sm:w-auto"
              >
                Download CV
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
