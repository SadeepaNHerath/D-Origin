"use client";

import { useState } from "react";
import { Check, Copy, Download, Search, Trash2 } from "lucide-react";
import { renderTicketToPngBlob } from "@/lib/ticketRenderer";
import {
  buildVerifyUrl,
  type ParticipantTicket,
  sanitizeFilename,
} from "@/lib/tickets";

interface TicketHistoryListProps {
  tickets: ParticipantTicket[];
  onClearHistory: () => void;
}

export function TicketHistoryList({
  tickets,
  onClearHistory,
}: TicketHistoryListProps) {
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = tickets.filter((t) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      t.fullName.toLowerCase().includes(q) ||
      t.ticketId.toLowerCase().includes(q) ||
      t.classLabel.toLowerCase().includes(q)
    );
  });

  const handleRedownload = async (ticket: ParticipantTicket) => {
    const blob = await renderTicketToPngBlob(ticket, window.location.origin);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DORIGIN-${ticket.ticketId}-${sanitizeFilename(
      ticket.fullName,
    )}.png`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyVerifyLink = async (ticket: ParticipantTicket) => {
    const url = buildVerifyUrl(window.location.origin, ticket);
    await navigator.clipboard.writeText(url);
    setCopiedId(ticket.ticketId);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-sm">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-serif text-xl font-bold text-chalkboard">
            Generated Pass History ({tickets.length})
          </h3>
          <p className="text-xs text-muted">
            Saved in this browser so you can quickly re-download or copy a
            participant&apos;s verify link.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-muted" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or ID..."
              className="rounded-full border border-vintage-border bg-paper py-1.5 pr-4 pl-8 text-xs outline-none focus:border-chalkboard"
            />
          </div>

          {tickets.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 rounded-full border border-vintage-border px-3 py-1.5 text-xs font-semibold text-muted hover:text-terracotta"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">
          {tickets.length === 0
            ? "No QR passes generated yet. Create your first pass above!"
            : "No matching passes found."}
        </p>
      ) : (
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <div
              key={`${t.ticketId}-${t.createdAt}`}
              className="flex flex-col justify-between rounded-2xl border border-vintage-border bg-paper p-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-terracotta">
                    {t.ticketId}
                  </span>
                  <span className="rounded-full bg-chalkboard/10 px-2 py-0.5 text-[10px] font-semibold text-chalkboard">
                    {t.classLabel}
                  </span>
                </div>
                <p className="mt-1.5 font-serif text-base font-bold text-ink">
                  {t.fullName}
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  {t.guests} Guest(s) • {t.mealPreference}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleRedownload(t)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-chalkboard px-3 py-1.5 text-xs font-semibold text-white hover:bg-chalkboard-deep"
                >
                  <Download className="h-3.5 w-3.5" />
                  PNG
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyVerifyLink(t)}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-vintage-border bg-card px-3 py-1.5 text-xs font-semibold text-chalkboard hover:bg-chalkboard/5"
                >
                  {copiedId === t.ticketId ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Link
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
