"use client";

import { useState } from "react";
import JSZip from "jszip";
import Papa from "papaparse";
import { Archive, FileSpreadsheet, Trash2, Upload } from "lucide-react";
import { renderTicketToPngBlob } from "@/lib/ticketRenderer";
import {
  generateTicketId,
  type ParticipantTicket,
  sanitizeFilename,
} from "@/lib/tickets";

interface BulkTicketImporterProps {
  onTicketsGenerated: (tickets: ParticipantTicket[]) => void;
}

const SAMPLE_CSV = `Full Name,Class,Phone,Guests,Meal
Kasun Perera,Grade 5-A,+94 77 111 2233,1,Non-Veg
Dilani Silva,Grade 4-B,+94 71 444 5566,2,Veg
Ruwan Bandara,Grade 5-B,+94 76 777 8899,1,Non-Veg`;

export function BulkTicketImporter({
  onTicketsGenerated,
}: BulkTicketImporterProps) {
  const [csvText, setCsvText] = useState("");
  const [parsedTickets, setParsedTickets] = useState<ParticipantTicket[]>([]);
  const [exporting, setExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const parseCsvContent = (content: string) => {
    const result = Papa.parse<Record<string, string>>(content.trim(), {
      header: true,
      skipEmptyLines: true,
    });

    const rows: ParticipantTicket[] = result.data
      .map((row) => {
        const values = Object.values(row);
        const fullName =
          row["Full Name"] ||
          row["Name"] ||
          row["full_name"] ||
          row["name"] ||
          values[0] ||
          "";
        if (!fullName.trim()) return null;

        return {
          ticketId: generateTicketId(),
          fullName: fullName.trim(),
          classLabel: (
            row["Class"] ||
            row["Grade"] ||
            row["class"] ||
            "Grade 1–5"
          ).trim(),
          phone: (row["Phone"] || row["WhatsApp"] || row["phone"] || "").trim(),
          guests: Math.max(1, Number(row["Guests"] || row["guests"] || 1) || 1),
          mealPreference: (
            row["Meal"] ||
            row["Meal Preference"] ||
            row["meal"] ||
            "Standard"
          ).trim(),
          createdAt: new Date().toISOString(),
        };
      })
      .filter((item): item is ParticipantTicket => item !== null);

    setParsedTickets(rows);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      setCsvText(text);
      parseCsvContent(text);
    };
    reader.readAsText(file);
  };

  const handleDownloadZip = async () => {
    if (parsedTickets.length === 0) return;
    setExporting(true);
    setProgress(0);

    try {
      const zip = new JSZip();
      const origin = window.location.origin;

      for (let i = 0; i < parsedTickets.length; i++) {
        const ticket = parsedTickets[i];
        const blob = await renderTicketToPngBlob(ticket, origin);
        const filename = `DORIGIN-${ticket.ticketId}-${sanitizeFilename(
          ticket.fullName,
        )}.png`;
        zip.file(filename, blob);
        setProgress(Math.round(((i + 1) / parsedTickets.length) * 100));
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `DORIGIN-QR-Passes-${parsedTickets.length}.zip`;
      a.click();
      URL.revokeObjectURL(url);

      onTicketsGenerated(parsedTickets);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-bold text-chalkboard">
              Bulk Import from Google Forms CSV
            </h2>
            <p className="mt-1 text-xs text-muted">
              Export your Google Sheet responses as <code>.csv</code> and upload
              or paste below to batch-generate QR passes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCsvText(SAMPLE_CSV);
              parseCsvContent(SAMPLE_CSV);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-vintage-border bg-paper px-4 py-2 text-xs font-semibold text-chalkboard hover:bg-chalkboard/5"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-terracotta" />
            Load Sample CSV
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="flex h-full min-h-[140px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-vintage-border bg-paper p-5 text-center transition-colors hover:border-chalkboard">
              <Upload className="h-6 w-6 text-terracotta" />
              <span className="mt-2 text-xs font-semibold text-chalkboard">
                Upload Google Forms .csv
              </span>
              <span className="mt-1 text-[11px] text-muted">
                Columns: Full Name, Class, Phone, Guests, Meal
              </span>
              <input
                type="file"
                accept=".csv,text/csv"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="md:col-span-8">
            <textarea
              value={csvText}
              onChange={(e) => {
                setCsvText(e.target.value);
                parseCsvContent(e.target.value);
              }}
              placeholder="Or paste CSV rows here (with header row: Full Name,Class,Phone,Guests,Meal)..."
              rows={5}
              className="h-full w-full rounded-2xl border border-vintage-border bg-paper p-3.5 font-mono text-xs text-ink outline-none focus:border-chalkboard"
            />
          </div>
        </div>
      </div>

      {parsedTickets.length > 0 && (
        <div className="rounded-3xl border border-vintage-border bg-card p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif text-lg font-bold text-chalkboard">
                Ready to Generate ({parsedTickets.length} Passes)
              </h3>
              <p className="text-xs text-muted">
                Each participant gets a unique Ticket ID and scannable QR pass.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setParsedTickets([]);
                  setCsvText("");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-vintage-border px-4 py-2 text-xs font-semibold text-muted hover:text-terracotta"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={exporting}
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-2.5 text-xs font-semibold text-white shadow-md hover:bg-terracotta/90 disabled:opacity-60"
              >
                <Archive className="h-4 w-4" />
                {exporting
                  ? `Packing ZIP (${progress}%)...`
                  : "Download All Passes (.zip)"}
              </button>
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-vintage-border text-muted">
                  <th className="py-2.5 pr-4 font-mono">Ticket ID</th>
                  <th className="py-2.5 pr-4">Participant</th>
                  <th className="py-2.5 pr-4">Class</th>
                  <th className="py-2.5 pr-4">Phone</th>
                  <th className="py-2.5 pr-4">Guests</th>
                  <th className="py-2.5">Meal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vintage-border/60">
                {parsedTickets.map((t) => (
                  <tr key={t.ticketId}>
                    <td className="py-2.5 pr-4 font-mono font-semibold text-terracotta">
                      {t.ticketId}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-ink">
                      {t.fullName}
                    </td>
                    <td className="py-2.5 pr-4 text-muted">{t.classLabel}</td>
                    <td className="py-2.5 pr-4 font-mono text-muted">
                      {t.phone || "—"}
                    </td>
                    <td className="py-2.5 pr-4">{t.guests}</td>
                    <td className="py-2.5 text-muted">{t.mealPreference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
