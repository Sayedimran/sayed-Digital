"use client";

import Image from "next/image";
import Link from "next/link";
import { FOOTER_SERVICES, PERSON } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cyan-border bg-background-secondary">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link href="#top" className="inline-flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="AS logo"
                width={44}
                height={44}
              />
              <div>
                <p className="font-orbitron text-sm font-bold uppercase tracking-[0.2em] text-white">
                  {PERSON.shortName}
                </p>
                <p className="mt-1 max-w-xs font-inter text-sm text-gray-400">
                  {PERSON.title}
                </p>
              </div>
            </Link>
          </div>

          <div>
            <h3 className="mb-4 font-orbitron text-xs font-bold uppercase tracking-[0.3em] text-cyan">
              Services
            </h3>
            <ul className="space-y-2 font-inter text-sm text-gray-400">
              {FOOTER_SERVICES.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="transition-colors hover:text-cyan"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-orbitron text-xs font-bold uppercase tracking-[0.3em] text-cyan">
              Connect
            </h3>
            <ul className="space-y-2 font-inter text-sm text-gray-400">
              <li>
                <a
                  href={`mailto:${PERSON.email}`}
                  className="transition-colors hover:text-cyan"
                >
                  {PERSON.email}
                </a>
              </li>
              <li>
                <a
                  href={PERSON.whatsappLink}
                  className="transition-colors hover:text-cyan"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={PERSON.linkedin}
                  className="transition-colors hover:text-cyan"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-cyan-border pt-8 md:flex-row">
          <p className="text-center font-inter text-xs text-gray-500 md:text-left">
            © {year} {PERSON.name}. All rights reserved. · {PERSON.location}
          </p>
          <div className="flex items-center gap-4 text-lg text-gray-400">
            <a
              href={PERSON.facebook}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook" />
            </a>
            <a
              href={PERSON.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin" />
            </a>
            <a
              href={PERSON.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan"
              aria-label="WhatsApp"
            >
              <i className="fa-brands fa-whatsapp" />
            </a>
            <a
              href={`mailto:${PERSON.email}`}
              className="hover:text-cyan"
              aria-label="Email"
            >
              <i className="fa-solid fa-envelope" />
            </a>
            <a
              href={PERSON.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
