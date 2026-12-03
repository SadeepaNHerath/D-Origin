"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, KeyRound, Lock } from "lucide-react";

interface AdminLoginGateProps {
  onSuccess: () => void;
}

export function AdminLoginGate({ onSuccess }: AdminLoginGateProps) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setError(data.error || "Authentication failed.");
        return;
      }
      onSuccess();
    } catch {
      setError("Network error while verifying passcode.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-paper px-4">
      <div className="w-full max-w-md rounded-3xl border border-vintage-border bg-card p-8 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-chalkboard text-gold">
            <Lock className="h-6 w-6" />
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-chalkboard"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Landing
          </Link>
        </div>

        <h1 className="font-serif text-2xl font-bold text-chalkboard">
          D&apos;ORIGIN Organizer Studio
        </h1>
        <p className="mt-1.5 text-sm text-muted">
          Enter the organizer passcode to generate and download QR entry passes
          for registered participants.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="passcode"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-chalkboard"
            >
              Organizer Passcode
            </label>
            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-3 left-3.5 h-4 w-4 text-muted" />
              <input
                id="passcode"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                required
                className="w-full rounded-xl border border-vintage-border bg-paper py-2.5 pr-4 pl-10 text-sm text-ink outline-none focus:border-chalkboard"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-terracotta/30 bg-terracotta/10 px-3.5 py-2 text-xs font-medium text-terracotta">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-chalkboard py-3 text-sm font-semibold text-white transition-colors hover:bg-chalkboard-deep disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Unlock QR Ticket Studio"}
          </button>
        </form>

        <p className="mt-5 text-center font-mono text-[11px] text-muted">
          Default dev passcode: <span className="text-chalkboard">dorigin2026</span>
        </p>
      </div>
    </div>
  );
}
