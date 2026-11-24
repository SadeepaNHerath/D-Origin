export const EVENT_CONFIG = {
  name: "D'ORIGIN",
  tagline: "Back to Where Our Story Began",
  schoolName: "Daladagama Primary School",
  schoolLocation: "Daladagama, Maho, Kurunegala District",
  grades: "Grades 1 – 5",
  dateISO: "2026-12-24T09:30:00+05:30",
  dateDisplay: "Thursday, 24th December 2026",
  timeDisplay: "9:30 AM – 6:00 PM",
  venue: {
    name: "Hotel Dilki",
    area: "Maho Area",
    address: "Anuradhapura Road, Imbulgodayagama, Balalla, Sri Lanka",
    phone: "+94 71 731 1786",
    facilities: "Banquet Hall & Garden Dining",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Dilki+Balalla+Maho+Sri+Lanka",
  },
  googleFormUrl:
    process.env.NEXT_PUBLIC_GOOGLE_FORM_URL ||
    "https://docs.google.com/forms/d/e/1FAIpQLSf_REPLACE_WITH_YOUR_FORM_ID/viewform",
};

export interface MemoryCardItem {
  id: string;
  tag: "Classroom" | "Playground" | "Traditions" | "Friends";
  title: string;
  gradeLabel: string;
  caption: string;
  backstory: string;
  handwrittenNote: string;
  accent: string;
  tilt: string;
}

export const MEMORY_CARDS: MemoryCardItem[] = [
  {
    id: "morning-bell",
    tag: "Traditions",
    title: "7:30 AM Morning Assembly",
    gradeLabel: "Grades 1 – 5",
    caption: "Lining up in crisp white uniforms under the morning sun.",
    backstory:
      "Standing tallest at the back, trying not to giggle during announcements, and singing the school song together before marching off to class.",
    handwrittenNote: "Who always forgot their tie?",
    accent: "#1E3A2F",
    tilt: "-rotate-2",
  },
  {
    id: "chalk-duster",
    tag: "Classroom",
    title: "Chalk Dust & Double-Ruled Books",
    gradeLabel: "Grade 1 & 2",
    caption: "Our very first Sinhala & English letters on the green board.",
    backstory:
      "The pride of being chosen as monitor to dust the chalkboard outside, and carefully covering exercise books with brown paper and labels.",
    handwrittenNote: "Teacher's favorite chalk color!",
    accent: "#C85A32",
    tilt: "rotate-2",
  },
  {
    id: "interval-bell",
    tag: "Playground",
    title: "10:30 AM Interval Dash",
    gradeLabel: "Grades 3 – 5",
    caption: "The moment the brass bell rang, lunch boxes flew open.",
    backstory:
      "Sharing pol sambol & parippu, racing to the canteen, and squeezing in 15 minutes of tag or tennis-ball cricket before the second bell.",
    handwrittenNote: "Best 20 minutes of the day",
    accent: "#D4A34F",
    tilt: "-rotate-1",
  },
  {
    id: "scholarship-prep",
    tag: "Classroom",
    title: "Grade 5 Scholarship Days",
    gradeLabel: "Grade 5",
    caption: "Extra morning classes, past papers, and big primary-school dreams.",
    backstory:
      "Counting down to the big August exam together—comparing answers on the veranda and cheering each other on like a true family.",
    handwrittenNote: "Our final year together!",
    accent: "#2D5A47",
    tilt: "rotate-1",
  },
  {
    id: "sports-meet",
    tag: "Playground",
    title: "Annual Sports Meet & House Tents",
    gradeLabel: "Grades 1 – 5",
    caption: "Colored flags, sack races, and cheering until our voices gave out.",
    backstory:
      "Decorating the house tents with coconut leaves and crepe paper, running the 50m dash barefoot on the Daladagama grounds.",
    handwrittenNote: "House pride never fades!",
    accent: "#B84A27",
    tilt: "-rotate-2",
  },
  {
    id: "monsoon-walk",
    tag: "Friends",
    title: "Rainy Afternoon Walks Home",
    gradeLabel: "Daladagama Road",
    caption: "Sharing one umbrella with three friends and splashing through puddles.",
    backstory:
      "Before mobile phones or group chats—just promising 'see you tomorrow morning!' at the junction before heading home.",
    handwrittenNote: "Now we finally meet again!",
    accent: "#1E3A2F",
    tilt: "rotate-2",
  },
];

export interface ScheduleSlot {
  time: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const EVENT_SCHEDULE: ScheduleSlot[] = [
  {
    time: "09:30 AM",
    title: "QR Check-in & Welcome Chai",
    description:
      "Scan your D'ORIGIN QR pass at Hotel Dilki's reception, grab your name badge, and spot familiar faces.",
  },
  {
    time: "10:30 AM",
    title: "Opening Circle & 'Then vs. Now' Introductions",
    description:
      "A lighthearted roll call from Grade 1 to 5—what we dreamed of becoming back then vs. where life took us.",
    highlight: true,
  },
  {
    time: "12:00 PM",
    title: "Nostalgia Games & Primary School Trivia",
    description:
      "Rapid-fire Grade 1–5 memories, funny awards, and live group photo sessions.",
  },
  {
    time: "01:30 PM",
    title: "Grand Reunion Lunch at Hotel Dilki",
    description:
      "Feast together in the banquet hall, catch up at the tables, and toast to decades of friendship.",
    highlight: true,
  },
  {
    time: "03:30 PM",
    title: "Memory Wall Signing, Music & Evening Tea",
    description:
      "Sign the batch keepsake board, share acoustic songs, and capture our official D'ORIGIN 2026 group portrait.",
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  funFact: string;
}

export const NOSTALGIA_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    question: "What was the undisputed #1 way to lose your pencil in Grade 2?",
    options: [
      "Lending it to the friend sitting next to you 'just for one minute'",
      "Dropping it under the wooden desk and finding it in Grade 4",
      "Sharpening it down to a 2cm stub because it looked cool",
      "All of the above!",
    ],
    correctIndex: 3,
    funFact: "Every single pencil had a mysterious journey—usually ending up chewed at the eraser end!",
  },
  {
    id: "q2",
    question: "What did the Class Monitor's biggest superpower feel like?",
    options: [
      "Writing noisy friends' names on the chalkboard",
      "Carrying the stack of exercise books to the staff room",
      "Ringing or watching for the interval bell",
      "Holding the chalk box like a treasure chest",
    ],
    correctIndex: 0,
    funFact: "Nothing struck fear like seeing your name under 'Talkers' with a star next to it!",
  },
  {
    id: "q3",
    question: "Where are we bringing the Daladagama Grade 1–5 crew back together on Dec 24?",
    options: [
      "In a Zoom call",
      "Hotel Dilki, Anuradhapura Rd, Balalla (Maho)",
      "Only in a WhatsApp group",
      "Next year maybe",
    ],
    correctIndex: 1,
    funFact: "No more 'let's meet soon'—we're actually doing it at Hotel Dilki on 24th December!",
  },
];
