import type { Metadata } from "next";
import {
  Caveat,
  Fraunces,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "D'ORIGIN | Daladagama Primary School Grade 1–5 Reunion",
  description:
    "Years after Grade 1 to 5 at Daladagama Primary School, we are reuniting on 24th December 2026 at Hotel Dilki, Maho. Register now and relive our favorite childhood memories.",
  keywords: [
    "D'ORIGIN",
    "Daladagama Primary School",
    "Maho Reunion",
    "Hotel Dilki Maho",
    "Primary School Get Together",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink selection:bg-terracotta/20 selection:text-chalkboard">
        {children}
      </body>
    </html>
  );
}
