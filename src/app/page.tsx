import { CountdownTimer } from "@/components/landing/CountdownTimer";
import { Footer } from "@/components/landing/Footer";
import { HeroSection } from "@/components/landing/HeroSection";
import { MemoryWall } from "@/components/landing/MemoryWall";
import { Navbar } from "@/components/landing/Navbar";
import { NostalgiaQuiz } from "@/components/landing/NostalgiaQuiz";
import { ScheduleAndVenue } from "@/components/landing/ScheduleAndVenue";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection countdownSlot={<CountdownTimer />} />
        <MemoryWall />
        <NostalgiaQuiz />
        <ScheduleAndVenue />
      </main>
      <Footer />
    </div>
  );
}
