"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AVAILABILITY_ROWS,
  BUDGET_OPTIONS,
  CONTACT_SERVICES,
  PERSON,
  WHAT_YOU_GET,
} from "@/lib/data";
import { useToast } from "@/components/ui/Toast";
import { SectionTag } from "@/components/ui/SectionTag";

export function Contact() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: CONTACT_SERVICES[0],
    budget: BUDGET_OPTIONS[0],
    message: "",
  });

  const onChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast("Please fill in name, email, and message.", "error");
      return;
    }

    setLoading(true);

    const waText = `Hello Abu Sayed! 👋
New Project Inquiry from Portfolio

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}
Service: ${form.service}
Budget: ${form.budget}

Message:
${form.message}`;

    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch {
      /* WhatsApp + mailto still run as primary paths */
    }

    window.open(
      `https://wa.me/8801916685363?text=${encodeURIComponent(waText)}`,
      "_blank"
    );

    const mailBody = encodeURIComponent(waText);
    const mailto = `mailto:ursayed497@gmail.com?subject=${encodeURIComponent(
      "Portfolio inquiry — " + form.name
    )}&body=${mailBody}`;
    window.setTimeout(() => {
      window.open(mailto, "_blank");
    }, 500);

    showToast(
      "Thanks! WhatsApp opened — check for an email draft backup.",
      "success"
    );
    setLoading(false);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <SectionTag className="block">Hire Me</SectionTag>
          <h2 className="font-orbitron text-3xl font-black text-white md:text-4xl">
            Let&apos;s Build Your <span className="text-cyan">Next Win</span>
          </h2>
          <p className="mt-4 font-inter text-gray-400">
            Tell me about your goals—I&apos;ll reply with clear next steps.
          </p>
        </div>

        <div
          data-reveal
          className="mt-14 grid gap-12 lg:grid-cols-3"
        >
          <div className="lg:col-span-2">
            <form
              onSubmit={onSubmit}
              className="glass rounded-2xl border border-cyan-border p-6 md:p-8"
            >
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block font-inter text-sm text-gray-300">
                  Name *
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  />
                </label>
                <label className="block font-inter text-sm text-gray-300">
                  Email *
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  />
                </label>
                <label className="md:col-span-2 block font-inter text-sm text-gray-300">
                  Phone / WhatsApp
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  />
                </label>
                <label className="block font-inter text-sm text-gray-300">
                  Service
                  <select
                    name="service"
                    value={form.service}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  >
                    {CONTACT_SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block font-inter text-sm text-gray-300">
                  Budget
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={onChange}
                    className="mt-1 w-full rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  >
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="md:col-span-2 block font-inter text-sm text-gray-300">
                  Message *
                  <textarea
                    required
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={onChange}
                    className="mt-1 w-full resize-y rounded-lg border border-cyan-border bg-background-secondary px-3 py-2.5 font-inter text-white outline-none ring-cyan/30 focus:ring-2"
                  />
                </label>
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                data-cursor-hover
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan to-brand-blue py-3 font-orbitron text-sm font-bold uppercase tracking-widest text-background-primary shadow-glow-btn disabled:opacity-60 md:w-auto md:px-10"
              >
                {loading ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-paper-plane" />
                    Submit Inquiry
                  </>
                )}
              </motion.button>
            </form>
          </div>

          <div className="space-y-8">
            <a
              href={PERSON.whatsappLink}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              className="flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-4 font-inter text-sm font-bold uppercase tracking-wider text-white shadow-lg transition hover:brightness-110"
            >
              <i className="fa-brands fa-whatsapp text-xl" />
              Chat on WhatsApp
            </a>

            <div className="glass rounded-2xl border border-cyan-border p-5">
              <h3 className="font-orbitron text-sm font-bold uppercase tracking-widest text-cyan">
                Availability
              </h3>
              <table className="mt-4 w-full font-inter text-sm text-gray-300">
                <tbody>
                  {AVAILABILITY_ROWS.map((row) => (
                    <tr key={row.day} className="border-t border-cyan-border/40">
                      <td className="py-2 pr-4 text-gray-400">{row.day}</td>
                      <td className="py-2 text-right text-gray-200">
                        {row.hours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="glass rounded-2xl border border-cyan-border p-5">
              <h3 className="font-orbitron text-sm font-bold uppercase tracking-widest text-cyan">
                What You Get
              </h3>
              <ul className="mt-4 space-y-3 font-inter text-sm text-gray-300">
                {WHAT_YOU_GET.map((item) => (
                  <li key={item} className="flex gap-2">
                    <i className="fa-solid fa-check mt-0.5 text-cyan" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
