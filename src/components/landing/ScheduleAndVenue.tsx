"use client";

import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  QrCode,
  Utensils,
} from "lucide-react";
import { EVENT_CONFIG, EVENT_SCHEDULE } from "@/config/event";

export function ScheduleAndVenue() {
  return (
    <section id="schedule" className="border-b border-vintage-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Day Itinerary */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
              <Clock className="h-3.5 w-3.5" />
              24th December Itinerary
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chalkboard sm:text-4xl">
              How Our Reunion Day Unfolds
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              A relaxed, full-day gathering designed for real conversations,
              laughs, and catching up.
            </p>

            <div className="mt-8 space-y-4">
              {EVENT_SCHEDULE.map((slot, index) => (
                <motion.div
                  key={slot.time}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex gap-4 rounded-2xl border p-4 sm:p-5 ${
                    slot.highlight
                      ? "border-terracotta/35 bg-terracotta/5"
                      : "border-vintage-border bg-card"
                  }`}
                >
                  <div className="shrink-0">
                    <span className="inline-block rounded-lg bg-chalkboard px-3 py-1.5 font-mono text-xs font-bold text-gold">
                      {slot.time}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-chalkboard">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {slot.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hotel Dilki Venue Card */}
          <div id="venue" className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-md sm:p-8">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
                  <MapPin className="h-3.5 w-3.5" />
                  Official Venue
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-chalkboard">
                  {EVENT_CONFIG.venue.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted">
                  {EVENT_CONFIG.venue.area} • {EVENT_CONFIG.venue.facilities}
                </p>

                <div className="mt-6 space-y-3 border-t border-vintage-border pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span className="text-ink">
                      {EVENT_CONFIG.venue.address}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-terracotta" />
                    <a
                      href={`tel:${EVENT_CONFIG.venue.phone.replace(/\s+/g, "")}`}
                      className="font-mono text-ink hover:text-terracotta"
                    >
                      {EVENT_CONFIG.venue.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Utensils className="h-4 w-4 shrink-0 text-terracotta" />
                    <span className="text-ink">
                      Banquet Hall &amp; Lunch Included for Registered Friends
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={EVENT_CONFIG.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-chalkboard px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-chalkboard-deep"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={EVENT_CONFIG.googleFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta/90"
                  >
                    Register for D&apos;ORIGIN
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-gold/40 bg-gold/10 p-5">
                <div className="flex items-start gap-3">
                  <QrCode className="mt-0.5 h-6 w-6 shrink-0 text-chalkboard" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-chalkboard">
                      How Your Entry Pass Works
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      1. Fill out the Google Form via the Register button.
                      <br />
                      2. Our organizing team generates your personalized{" "}
                      <strong>D&apos;ORIGIN QR Ticket</strong>.
                      <br />
                      3. We send your pass directly to you—just show it at
                      Hotel Dilki on Dec 24!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
