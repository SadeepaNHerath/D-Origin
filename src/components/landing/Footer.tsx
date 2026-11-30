import Link from "next/link";
import { GraduationCap, Heart } from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

export function Footer() {
  return (
    <footer className="bg-chalkboard-deep py-12 text-white/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/20 text-gold">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-bold text-white">
                {EVENT_CONFIG.name}
              </span>
            </div>
            <p className="mt-2 max-w-md text-sm text-white/70">
              {EVENT_CONFIG.schoolName} ({EVENT_CONFIG.grades}) Reunion •{" "}
              {EVENT_CONFIG.dateDisplay} at {EVENT_CONFIG.venue.name}, Maho.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={EVENT_CONFIG.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-terracotta px-5 py-2 font-semibold text-white hover:bg-terracotta/90"
            >
              Register Now
            </a>
            <Link
              href="/admin"
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-white/85 hover:bg-white/10"
            >
              Organizer QR Studio
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-xs text-white/55 sm:flex-row">
          <p className="flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 text-terracotta" /> for our
            Daladagama Primary School batchmates.
          </p>
          <p>See you on 24th December 2026 in Maho!</p>
        </div>
      </div>
    </footer>
  );
}
