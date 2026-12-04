"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { Download, RefreshCw, Sparkles } from "lucide-react";
import {
  renderTicketToCanvas,
  renderTicketToPngBlob,
} from "@/lib/ticketRenderer";
import {
  generateTicketId,
  type ParticipantTicket,
  sanitizeFilename,
} from "@/lib/tickets";

interface SingleTicketFormProps {
  onTicketGenerated: (ticket: ParticipantTicket) => void;
}

export function SingleTicketForm({ onTicketGenerated }: SingleTicketFormProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fullName, setFullName] = useState("Sadeepa Herath");
  const [classLabel, setClassLabel] = useState("Grade 5-A");
  const [phone, setPhone] = useState("+94 77 000 0000");
  const [guests, setGuests] = useState(1);
  const [mealPreference, setMealPreference] = useState("Non-Veg");
  const [ticketId, setTicketId] = useState(() => generateTicketId());
  const [downloading, setDownloading] = useState(false);

  const currentTicket: ParticipantTicket = {
    ticketId,
    fullName: fullName.trim() || "Old Friend",
    classLabel: classLabel.trim() || "Grade 1–5",
    phone: phone.trim(),
    guests,
    mealPreference,
    createdAt: new Date().toISOString(),
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    void renderTicketToCanvas(canvas, currentTicket, origin);
  });

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const origin = window.location.origin;
      const blob = await renderTicketToPngBlob(currentTicket, origin);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `DORIGIN-${currentTicket.ticketId}-${sanitizeFilename(
        currentTicket.fullName,
      )}.png`;
      a.click();
      URL.revokeObjectURL(url);

      onTicketGenerated(currentTicket);
      confetti({ particleCount: 45, spread: 55, origin: { y: 0.75 } });
      setTicketId(generateTicketId());
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-sm lg:col-span-5">
        <h2 className="font-serif text-xl font-bold text-chalkboard">
          Create Single QR Pass
        </h2>
        <p className="mt-1 text-xs text-muted">
          Fill in the participant&apos;s details from your Google Form response
          and download the PNG to send via WhatsApp.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-chalkboard">
              Participant Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Kasun Perera"
              className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-chalkboard"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-chalkboard">
                Grade / Class
              </label>
              <input
                type="text"
                value={classLabel}
                onChange={(e) => setClassLabel(e.target.value)}
                placeholder="e.g. Grade 5-A"
                className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-chalkboard"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-chalkboard">
                Guests
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={guests}
                onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-chalkboard"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-chalkboard">
                WhatsApp / Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+94 77 ..."
                className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-chalkboard"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-chalkboard">
                Meal Preference
              </label>
              <select
                value={mealPreference}
                onChange={(e) => setMealPreference(e.target.value)}
                className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 text-sm outline-none focus:border-chalkboard"
              >
                <option value="Non-Veg">Non-Veg</option>
                <option value="Veg">Vegetarian</option>
                <option value="Halal">Halal</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-chalkboard">
              Ticket ID
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                className="w-full rounded-xl border border-vintage-border bg-paper px-3.5 py-2.5 font-mono text-xs outline-none focus:border-chalkboard"
              />
              <button
                type="button"
                onClick={() => setTicketId(generateTicketId())}
                title="Generate new ID"
                className="inline-flex items-center justify-center rounded-xl border border-vintage-border bg-paper px-3 text-chalkboard hover:bg-chalkboard/5"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading || !fullName.trim()}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:bg-terracotta/90 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {downloading ? "Rendering PNG..." : "Download QR Pass (PNG)"}
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-sm lg:col-span-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-chalkboard">
            <Sparkles className="h-3.5 w-3.5 text-terracotta" />
            Live Pass Preview (1200 × 620 px)
          </span>
          <span className="font-mono text-xs text-muted">{ticketId}</span>
        </div>

        <div className="overflow-hidden rounded-2xl border border-vintage-border bg-paper p-2">
          <canvas
            ref={canvasRef}
            className="h-auto w-full rounded-xl shadow-xs"
          />
        </div>
      </div>
    </div>
  );
}
