"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

interface HeroSectionProps {
  countdownSlot?: ReactNode;
}

export function HeroSection({ countdownSlot }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-vintage-border halftone-dots">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-chalkboard/20 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-chalkboard shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-terracotta" />
              {EVENT_CONFIG.schoolName} • {EVENT_CONFIG.grades}
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-chalkboard sm:text-5xl lg:text-6xl">
              From Grade 1 Chalkboards to{" "}
              <span className="relative inline-block text-terracotta">
                Hotel Dilki
                <svg
                  viewBox="0 0 220 14"
                  className="absolute -bottom-1.5 left-0 w-full text-gold/70"
                  fill="none"
                >
                  <path
                    d="M3 10C65 3 145 2 217 9"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              Years have passed since we shared double-ruled exercise books,
              morning assemblies, and interval-bell sprints at{" "}
              <strong className="font-semibold text-ink">
                {EVENT_CONFIG.schoolName}
              </strong>
              . This December 24th, our Grade 1–5 batch is finally meeting again
              in Maho to laugh, remember, and pick up right where we left off.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm font-medium text-chalkboard">
              <span className="inline-flex items-center gap-2 rounded-lg bg-card px-3.5 py-2 shadow-xs ring-1 ring-vintage-border">
                <Calendar className="h-4 w-4 text-terracotta" />
                {EVENT_CONFIG.dateDisplay}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg bg-card px-3.5 py-2 shadow-xs ring-1 ring-vintage-border">
                <MapPin className="h-4 w-4 text-terracotta" />
                {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.area}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={EVENT_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-terracotta px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-terracotta/90 hover:shadow-lg active:scale-[0.98]"
              >
                Register via Google Form
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#memories"
                className="inline-flex items-center gap-2 rounded-full border border-chalkboard/25 bg-card px-6 py-3.5 text-sm font-semibold text-chalkboard transition-colors hover:bg-chalkboard hover:text-white"
              >
                Walk Down Memory Lane
              </a>
            </div>

            <p className="mt-3 font-hand text-xl text-chalkboard/80">
              * After registering on the form, you&apos;ll receive your personal
              QR entry pass!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl chalkboard-surface p-6 text-white shadow-xl ring-4 ring-gold/30 sm:p-8">
              <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-xs uppercase tracking-widest text-gold">
                  Batch Reunion • 2026
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/90">
                  Maho
                </span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                {EVENT_CONFIG.name}
              </h2>
              <p className="mt-1 font-hand text-2xl text-gold">
                &ldquo;Same friends, bigger stories.&rdquo;
              </p>

              <div className="mt-6">{countdownSlot}</div>

              <div className="mt-6 rounded-2xl border border-white/15 bg-black/20 p-4 text-xs leading-relaxed text-white/85">
                <p className="font-semibold text-gold">
                  Why we&apos;re gathering:
                </p>
                <p className="mt-1">
                  No formal speeches—just old classmates from Grade 1 to 5
                  reconnecting over lunch, games, and childhood stories at{" "}
                  {EVENT_CONFIG.venue.name}.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
