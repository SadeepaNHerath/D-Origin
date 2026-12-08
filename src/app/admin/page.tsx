"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  FileSpreadsheet,
  LogOut,
  QrCode,
  Ticket,
} from "lucide-react";
import { AdminLoginGate } from "@/components/admin/AdminLoginGate";
import { BulkTicketImporter } from "@/components/admin/BulkTicketImporter";
import { SingleTicketForm } from "@/components/admin/SingleTicketForm";
import { TicketHistoryList } from "@/components/admin/TicketHistoryList";
import { EVENT_CONFIG } from "@/config/event";
import type { ParticipantTicket } from "@/lib/tickets";

const STORAGE_KEY = "dorigin_ticket_history_v1";

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const [activeTab, setActiveTab] = useState<"single" | "bulk">("single");
  const [history, setHistory] = useState<ParticipantTicket[]>([]);

  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch("/api/admin/auth");
        const data = (await res.json()) as { authenticated?: boolean };
        setAuthenticated(!!data.authenticated);
      } catch {
        setAuthenticated(false);
      }

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          setHistory(JSON.parse(raw) as ParticipantTicket[]);
        }
      } catch {
        // Ignore malformed localStorage
      }
    })();
  }, []);

  const persistHistory = (next: ParticipantTicket[]) => {
    setHistory(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleAddTickets = (newTickets: ParticipantTicket[]) => {
    persistHistory([...newTickets, ...history]);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  if (authenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-sm text-muted">
        Checking organizer session...
      </div>
    );
  }

  if (!authenticated) {
    return <AdminLoginGate onSuccess={() => setAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-vintage-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-chalkboard text-gold">
              <QrCode className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold text-chalkboard sm:text-xl">
                {EVENT_CONFIG.name} • Admin QR Ticket Studio
              </h1>
              <p className="text-xs text-muted">
                Generate &amp; download passes for Hotel Dilki (24 Dec 2026)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-vintage-border px-4 py-2 text-xs font-semibold text-chalkboard hover:bg-paper"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Landing Page
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/30 bg-terracotta/10 px-4 py-2 text-xs font-semibold text-terracotta hover:bg-terracotta/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              Lock Studio
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        <div className="inline-flex rounded-full border border-vintage-border bg-card p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveTab("single")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
              activeTab === "single"
                ? "bg-chalkboard text-white shadow-xs"
                : "text-muted hover:text-chalkboard"
            }`}
          >
            <Ticket className="h-3.5 w-3.5" />
            Single Ticket
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("bulk")}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition-all ${
              activeTab === "bulk"
                ? "bg-chalkboard text-white shadow-xs"
                : "text-muted hover:text-chalkboard"
            }`}
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Bulk Google Forms CSV
          </button>
        </div>

        {activeTab === "single" ? (
          <SingleTicketForm onTicketGenerated={(t) => handleAddTickets([t])} />
        ) : (
          <BulkTicketImporter onTicketsGenerated={handleAddTickets} />
        )}

        <TicketHistoryList
          tickets={history}
          onClearHistory={() => persistHistory([])}
        />
      </main>
    </div>
  );
}
