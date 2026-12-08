import { Suspense } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldAlert,
  UserCheck,
} from "lucide-react";
import { EVENT_CONFIG } from "@/config/event";

async function VerifyContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const ticketId = typeof params.id === "string" ? params.id : "";
  const fullName = typeof params.name === "string" ? params.name : "";
  const classLabel =
    typeof params.class === "string" ? params.class : "Grade 1–5";
  const guests = typeof params.guests === "string" ? params.guests : "1";
  const meal = typeof params.meal === "string" ? params.meal : "Standard";

  const isValid = Boolean(ticketId && fullName);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-3xl border border-vintage-border bg-card shadow-xl">
      <div
        className={`px-6 py-6 text-white ${
          isValid ? "bg-chalkboard" : "bg-terracotta"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-widest text-gold">
            {EVENT_CONFIG.name} • Entrance Check
          </span>
          {isValid ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-300" />
          ) : (
            <ShieldAlert className="h-6 w-6 text-white" />
          )}
        </div>
        <h1 className="mt-2 font-serif text-2xl font-bold">
          {isValid ? "Valid Reunion Pass" : "Invalid Pass Link"}
        </h1>
        <p className="mt-1 text-xs text-white/80">
          {EVENT_CONFIG.schoolName} ({EVENT_CONFIG.grades})
        </p>
      </div>

      {isValid ? (
        <div className="space-y-5 p-6">
          <div className="rounded-2xl border border-vintage-border bg-paper p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Admitting Old Friend
            </p>
            <p className="mt-1 font-serif text-2xl font-bold text-ink">
              {fullName}
            </p>
            <p className="mt-1 font-mono text-xs font-semibold text-terracotta">
              {ticketId}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-vintage-border p-3">
              <span className="block font-mono text-[10px] uppercase text-muted">
                Batch / Class
              </span>
              <span className="mt-1 block font-semibold text-chalkboard">
                {classLabel}
              </span>
            </div>
            <div className="rounded-xl border border-vintage-border p-3">
              <span className="block font-mono text-[10px] uppercase text-muted">
                Guests &amp; Meal
              </span>
              <span className="mt-1 block font-semibold text-chalkboard">
                {guests} Guest • {meal}
              </span>
            </div>
          </div>

          <div className="space-y-2 border-t border-vintage-border pt-4 text-xs text-muted">
            <p className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-terracotta" />
              {EVENT_CONFIG.dateDisplay} • {EVENT_CONFIG.timeDisplay}
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-terracotta" />
              {EVENT_CONFIG.venue.name}, {EVENT_CONFIG.venue.address}
            </p>
            <p className="flex items-center gap-2">
              <UserCheck className="h-4 w-4 text-emerald-600" />
              Welcome back, friend! Show this screen at reception.
            </p>
          </div>
        </div>
      ) : (
        <div className="p-6 text-sm text-muted">
          <p>
            This QR pass link is missing required ticket details. Please contact
            the D&apos;ORIGIN organizing team for a fresh pass.
          </p>
        </div>
      )}

      <div className="border-t border-vintage-border bg-paper px-6 py-4 text-center">
        <Link
          href="/"
          className="text-xs font-semibold text-chalkboard hover:text-terracotta"
        >
          Visit D&apos;ORIGIN Event Page →
        </Link>
      </div>
    </div>
  );
}

export default function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4 py-10">
      <Suspense
        fallback={
          <div className="rounded-3xl border border-vintage-border bg-card p-8 text-sm text-muted shadow-md">
            Verifying D&apos;ORIGIN pass...
          </div>
        }
      >
        <VerifyContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
