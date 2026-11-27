"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, RotateCw, Sparkles } from "lucide-react";
import { MEMORY_CARDS, type MemoryCardItem } from "@/config/event";

const TAGS: Array<"All" | MemoryCardItem["tag"]> = [
  "All",
  "Classroom",
  "Playground",
  "Traditions",
  "Friends",
];

export function MemoryWall() {
  const [activeTag, setActiveTag] = useState<"All" | MemoryCardItem["tag"]>("All");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [guestNotes, setGuestNotes] = useState<
    Array<{ id: string; author: string; note: string }>
  >([
    {
      id: "n1",
      author: "Kasun (Grade 5-A)",
      note: "Still remember sharing boiled chickpeas under the banyan tree!",
    },
    {
      id: "n2",
      author: "Dilani (Grade 4-B)",
      note: "Can't wait to see everyone at Hotel Dilki on Dec 24!",
    },
  ]);
  const [authorInput, setAuthorInput] = useState("");
  const [noteInput, setNoteInput] = useState("");

  const filteredCards =
    activeTag === "All"
      ? MEMORY_CARDS
      : MEMORY_CARDS.filter((card) => card.tag === activeTag);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const author = authorInput.trim();
    const note = noteInput.trim();
    if (!author || !note) return;

    setGuestNotes((prev) => [
      { id: `${Date.now()}`, author, note },
      ...prev.slice(0, 5),
    ]);
    setAuthorInput("");
    setNoteInput("");
  };

  return (
    <section id="memories" className="border-b border-vintage-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-terracotta">
              <BookOpen className="h-3.5 w-3.5" />
              Daladagama Archive
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-chalkboard sm:text-4xl">
              The Grade 1–5 Memory Wall
            </h2>
            <p className="mt-2 max-w-xl text-sm text-muted sm:text-base">
              Tap any Polaroid to flip it over and read the story behind those
              unforgettable primary school days.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-chalkboard text-white shadow-xs"
                      : "border border-vintage-border bg-card text-muted hover:border-chalkboard/40 hover:text-chalkboard"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCards.map((card) => {
            const isFlipped = !!flippedIds[card.id];
            return (
              <motion.div
                key={card.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className={`group cursor-pointer ${card.tilt} transition-transform duration-300 hover:rotate-0`}
                onClick={() => toggleFlip(card.id)}
              >
                <div className="relative rounded-2xl border border-vintage-border bg-card p-4 pb-6 shadow-md transition-shadow group-hover:shadow-xl">
                  <div
                    className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-xl p-5 text-white"
                    style={{
                      backgroundColor: isFlipped ? "#1F2421" : card.accent,
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/75">
                      <span>{card.gradeLabel}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px]">
                        <RotateCw className="h-3 w-3" />
                        {isFlipped ? "Front" : "Flip"}
                      </span>
                    </div>

                    {!isFlipped ? (
                      <div className="my-auto py-3">
                        <span className="inline-block rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-gold">
                          {card.tag}
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-bold leading-snug">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-white/85">
                          {card.caption}
                        </p>
                      </div>
                    ) : (
                      <div className="my-auto py-3">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-gold">
                          Remember when...
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-white/95">
                          {card.backstory}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center justify-between px-1">
                    <p className="font-hand text-2xl text-chalkboard">
                      {card.handwrittenNote}
                    </p>
                    <span className="text-[11px] font-medium text-muted">
                      #DOrigin
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Exercise Book Note Board */}
        <div className="mt-14 rounded-3xl border border-vintage-border ruled-paper p-6 shadow-sm sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-terracotta">
                <Sparkles className="h-3.5 w-3.5" />
                Sign the Exercise Book
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-chalkboard">
                Drop a quick shoutout
              </h3>
              <p className="mt-1 text-sm text-muted">
                Leave a nostalgic note on our batch wall before December 24th.
              </p>

              <form onSubmit={handleAddNote} className="mt-4 space-y-3">
                <input
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder="Your name & class (e.g. Nimal, 5-B)"
                  maxLength={50}
                  className="w-full rounded-xl border border-vintage-border bg-white/90 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-chalkboard"
                />
                <textarea
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Favorite Grade 1–5 memory or shoutout..."
                  rows={2}
                  maxLength={140}
                  className="w-full rounded-xl border border-vintage-border bg-white/90 px-3.5 py-2.5 text-sm text-ink outline-none focus:border-chalkboard"
                />
                <button
                  type="submit"
                  className="rounded-full bg-chalkboard px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-chalkboard-deep"
                >
                  Pin to Exercise Book
                </button>
              </form>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {guestNotes.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-vintage-border bg-card/95 p-4 shadow-xs"
                >
                  <p className="font-hand text-2xl leading-snug text-ink">
                    &ldquo;{item.note}&rdquo;
                  </p>
                  <p className="mt-3 font-mono text-[11px] font-semibold text-terracotta">
                    — {item.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
