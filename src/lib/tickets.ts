export interface ParticipantTicket {
  ticketId: string;
  fullName: string;
  classLabel: string;
  phone: string;
  guests: number;
  mealPreference: string;
  createdAt: string;
}

export function generateTicketId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DORG-2026-${suffix}`;
}

export function buildVerifyUrl(
  origin: string,
  ticket: ParticipantTicket,
): string {
  const params = new URLSearchParams({
    id: ticket.ticketId,
    name: ticket.fullName,
    class: ticket.classLabel || "Grade 1-5",
    guests: String(ticket.guests || 1),
    meal: ticket.mealPreference || "Standard",
  });
  return `${origin}/verify?${params.toString()}`;
}

export function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "participant";
}
