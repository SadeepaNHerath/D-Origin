# D'ORIGIN — Daladagama Primary School Grade 1–5 Reunion

A nostalgic yet modern Next.js web application for the **Daladagama Primary School (Grades 1–5)** get-together happening on **24th December 2026** at **Hotel Dilki, Maho**.

## Features

- **Nostalgic Landing Page (`/`)**:
  - Live countdown timer to **24th December 2026**
  - Interactive **Polaroid Memory Wall** with flip cards, category filters, and an Exercise Book shoutout board
  - Interactive **Grade 1–5 Time Capsule Trivia Quiz** with confetti celebration
  - Full day itinerary & **Hotel Dilki (Balalla, Maho)** venue card with Google Maps directions
  - Direct **Register via Google Form** CTA buttons
- **Admin QR Ticket Studio (`/admin`)**:
  - Passcode-protected organizer studio (`ADMIN_PASSCODE`, defaults to `dorigin2026`)
  - **Single Ticket Generator**: Live 1200×620px Canvas preview & instant PNG download
  - **Bulk CSV Import**: Upload or paste Google Forms CSV responses and download all passes as a `.zip`
  - **Pass History**: Searchable browser history with PNG re-download and verify-link copy
- **Entrance Verification (`/verify`)**:
  - Mobile-friendly pass verification page opened when scanning any ticket's QR code

## Getting Started

1. Copy `.env.example` to `.env.local` and set your Google Form URL and organizer passcode:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and run the development server:
   ```bash
   npm install
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) for the landing page and [http://localhost:3000/admin](http://localhost:3000/admin) for the QR Ticket Studio.
