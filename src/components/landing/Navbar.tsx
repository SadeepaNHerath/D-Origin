"use client";

import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Menu, Ticket, X } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

const NAV_LINKS = [
  { href: "#memories", label: "Memories" },
  { href: "#trivia", label: "Grade 1–5 Trivia" },
  { href: "#schedule", label: "Schedule" },
  { href: "#venue", label: "Hotel Dilki" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-vintage-border bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chalkboard text-gold shadow-sm transition-transform group-hover:-rotate-3">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-chalkboard">
              {EVENT_CONFIG.name}
            </span>
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Daladagama Primary
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-terracotta"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-vintage-border bg-card px-3.5 py-2 text-xs font-semibold text-chalkboard transition-colors hover:border-chalkboard/40 hover:bg-chalkboard/5"
          >
            <Ticket className="h-3.5 w-3.5" />
            Admin Pass
          </Link>
          <a
            href={EVENT_CONFIG.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-terracotta/90 hover:shadow-md active:scale-[0.98]"
          >
            Register Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-vintage-border p-2 text-chalkboard md:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-vintage-border bg-card px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink hover:bg-paper"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-vintage-border pt-3">
              <a
                href={EVENT_CONFIG.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-white"
              >
                Register on Google Form
              </a>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-vintage-border px-4 py-2 text-xs font-semibold text-chalkboard"
              >
                <Ticket className="h-3.5 w-3.5" />
                Admin QR Studio
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
