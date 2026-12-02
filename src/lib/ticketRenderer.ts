import QRCode from "qrcode";
import { EVENT_CONFIG } from "@/config/event";
import { buildVerifyUrl, type ParticipantTicket } from "@/lib/tickets";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderTicketToCanvas(
  canvas: HTMLCanvasElement,
  ticket: ParticipantTicket,
  origin: string,
): Promise<void> {
  const width = 1200;
  const height = 620;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background paper
  ctx.fillStyle = "#FAF6EE";
  ctx.fillRect(0, 0, width, height);

  // Outer ticket card
  const pad = 24;
  const cardW = width - pad * 2;
  const cardH = height - pad * 2;
  ctx.save();
  drawRoundedRect(ctx, pad, pad, cardW, cardH, 28);
  ctx.fillStyle = "#FFFDF8";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#1E3A2F";
  ctx.stroke();
  ctx.clip();

  // Left chalkboard header banner
  const stubX = 830;
  ctx.fillStyle = "#1E3A2F";
  ctx.fillRect(pad, pad, stubX - pad, 138);

  // Gold accent stripe
  ctx.fillStyle = "#D4A34F";
  ctx.fillRect(pad, pad + 138, stubX - pad, 6);

  // Event title & school
  ctx.fillStyle = "#D4A34F";
  ctx.font = "600 16px monospace";
  ctx.fillText("DALADAGAMA PRIMARY SCHOOL • GRADES 1–5 REUNION", pad + 36, pad + 48);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 52px Georgia, serif";
  ctx.fillText(EVENT_CONFIG.name, pad + 36, pad + 108);

  ctx.fillStyle = "#C85A32";
  drawRoundedRect(ctx, stubX - 210, pad + 36, 174, 38, 19);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 15px sans-serif";
  ctx.fillText("OFFICIAL PASS", stubX - 184, pad + 60);

  // Participant Name
  ctx.fillStyle = "#5B615C";
  ctx.font = "600 15px monospace";
  ctx.fillText("ADMITTING OLD FRIEND", pad + 36, pad + 196);

  ctx.fillStyle = "#1F2421";
  ctx.font = "bold 40px Georgia, serif";
  const displayName =
    ticket.fullName.length > 26
      ? `${ticket.fullName.slice(0, 25)}…`
      : ticket.fullName;
  ctx.fillText(displayName, pad + 36, pad + 246);

  // Metadata grid
  const metaY = pad + 306;
  const drawField = (label: string, value: string, x: number, y: number) => {
    ctx.fillStyle = "#5B615C";
    ctx.font = "600 13px monospace";
    ctx.fillText(label, x, y);
    ctx.fillStyle = "#1E3A2F";
    ctx.font = "bold 21px sans-serif";
    ctx.fillText(value, x, y + 30);
  };

  drawField("DATE & TIME", "24 DEC 2026 • 9:30 AM", pad + 36, metaY);
  drawField("BATCH / CLASS", ticket.classLabel || "Grade 1–5", pad + 390, metaY);
  drawField("VENUE", "Hotel Dilki, Maho", pad + 36, metaY + 86);
  drawField(
    "GUESTS / MEAL",
    `${ticket.guests || 1} Guest • ${ticket.mealPreference || "Standard"}`,
    pad + 390,
    metaY + 86,
  );

  // Bottom nostalgic quote bar
  ctx.fillStyle = "#FAF6EE";
  ctx.fillRect(pad, height - pad - 76, stubX - pad, 76);
  ctx.strokeStyle = "#E2D9C5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, height - pad - 76);
  ctx.lineTo(stubX, height - pad - 76);
  ctx.stroke();

  ctx.fillStyle = "#C85A32";
  ctx.font = "italic 22px Georgia, serif";
  ctx.fillText(
    '"From Grade 1 chalkboards to Hotel Dilki — see you there!"',
    pad + 36,
    height - pad - 30,
  );

  // Right QR Stub background
  ctx.fillStyle = "#F5EFE2";
  ctx.fillRect(stubX, pad, width - pad - stubX, cardH);

  // Perforated divider line
  ctx.save();
  ctx.setLineDash([10, 10]);
  ctx.strokeStyle = "#C8BFA8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(stubX, pad + 16);
  ctx.lineTo(stubX, height - pad - 16);
  ctx.stroke();
  ctx.restore();

  // Generate QR code onto offscreen canvas
  const verifyUrl = buildVerifyUrl(origin, ticket);
  const qrCanvas = document.createElement("canvas");
  await QRCode.toCanvas(qrCanvas, verifyUrl, {
    width: 248,
    margin: 2,
    color: {
      dark: "#1E3A2F",
      light: "#FFFFFF",
    },
  });

  // QR white frame
  const qrBoxSize = 264;
  const qrX = stubX + (width - pad - stubX - qrBoxSize) / 2;
  const qrY = pad + 88;
  drawRoundedRect(ctx, qrX, qrY, qrBoxSize, qrBoxSize, 18);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "#E2D9C5";
  ctx.stroke();

  ctx.drawImage(qrCanvas, qrX + 8, qrY + 8, 248, 248);

  // Stub header & ticket ID
  ctx.fillStyle = "#1E3A2F";
  ctx.font = "bold 16px monospace";
  ctx.textAlign = "center";
  const stubCenter = stubX + (width - pad - stubX) / 2;
  ctx.fillText("SCAN AT ENTRANCE", stubCenter, pad + 56);

  ctx.fillStyle = "#C85A32";
  ctx.font = "bold 22px monospace";
  ctx.fillText(ticket.ticketId, stubCenter, qrY + qrBoxSize + 48);

  ctx.fillStyle = "#5B615C";
  ctx.font = "500 14px sans-serif";
  ctx.fillText("Hotel Dilki • Balalla, Maho", stubCenter, qrY + qrBoxSize + 82);
  ctx.fillText("+94 71 731 1786", stubCenter, qrY + qrBoxSize + 106);

  ctx.textAlign = "left";
  ctx.restore();
}

export async function renderTicketToPngBlob(
  ticket: ParticipantTicket,
  origin: string,
): Promise<Blob> {
  const canvas = document.createElement("canvas");
  await renderTicketToCanvas(canvas, ticket, origin);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to export ticket PNG"));
    }, "image/png");
  });
}
