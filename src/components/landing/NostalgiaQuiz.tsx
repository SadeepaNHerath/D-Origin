"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { Award, CheckCircle2, RefreshCw } from "lucide-react";
import { EVENT_CONFIG, NOSTALGIA_QUIZ } from "@/config/event";

export function NostalgiaQuiz() {
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = NOSTALGIA_QUIZ[step];

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    if (optionIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 < NOSTALGIA_QUIZ.length) {
      setStep((prev) => prev + 1);
      setSelected(null);
    } else {
      setFinished(true);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 },
      });
    }
  };

  const handleReset = () => {
    setStep(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section
      id="trivia"
      className="border-b border-vintage-border bg-chalkboard py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 font-mono text-xs uppercase tracking-widest text-gold">
            <Award className="h-3.5 w-3.5" />
            Primary School Time Capsule
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl">
            How Well Do You Remember Grades 1–5?
          </h2>
          <p className="mt-2 text-sm text-white/75 sm:text-base">
            Quick 3-question warm-up before we meet at Hotel Dilki!
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/15 bg-black/25 p-6 shadow-xl backdrop-blur-xs sm:p-8">
          {!finished ? (
            <div>
              <div className="mb-5 flex items-center justify-between text-xs font-mono text-gold">
                <span>
                  Question {step + 1} of {NOSTALGIA_QUIZ.length}
                </span>
                <span>Score: {score}</span>
              </div>

              <h3 className="font-serif text-xl font-semibold text-white sm:text-2xl">
                {current.question}
              </h3>

              <div className="mt-6 grid gap-3">
                {current.options.map((option, idx) => {
                  const isPicked = selected === idx;
                  const isCorrect = idx === current.correctIndex;
                  let styles =
                    "border-white/15 bg-white/5 text-white/90 hover:bg-white/10";
                  if (selected !== null) {
                    if (isCorrect) {
                      styles =
                        "border-emerald-400 bg-emerald-500/20 text-white";
                    } else if (isPicked) {
                      styles =
                        "border-terracotta bg-terracotta/25 text-white";
                    } else {
                      styles = "border-white/10 bg-white/5 text-white/50";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      disabled={selected !== null}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${styles}`}
                    >
                      <span>{option}</span>
                      {selected !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/30 bg-gold/10 p-4 sm:flex-row sm:items-center">
                  <p className="text-xs leading-relaxed text-white/90 sm:text-sm">
                    <strong className="text-gold">Memory Unlock:</strong>{" "}
                    {current.funFact}
                  </p>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="shrink-0 rounded-full bg-gold px-5 py-2 text-xs font-bold text-chalkboard-deep transition-transform hover:scale-[1.02]"
                  >
                    {step + 1 < NOSTALGIA_QUIZ.length
                      ? "Next Question"
                      : "See My Result"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="font-hand text-3xl text-gold">
                Certified Daladagama Legend!
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold">
                You scored {score} / {NOSTALGIA_QUIZ.length}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-white/80">
                Whether you got 3/3 or just came for the memories, your seat at{" "}
                {EVENT_CONFIG.venue.name} is waiting.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={EVENT_CONFIG.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-terracotta px-6 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-terracotta/90"
                >
                  Confirm My Seat Now
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Play Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
