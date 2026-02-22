"use client";

import { useState } from "react";

type PersonalityKey = "bold" | "zen" | "artisan" | "indulgent";

const personalities: Record<
  PersonalityKey,
  { name: string; tagline: string; coffee: string }
> = {
  bold: {
    name: "Bold Adventurer",
    tagline: "You live for intensity.",
    coffee: "Double Espresso",
  },
  zen: {
    name: "Zen Minimalist",
    tagline: "Simple. Clean. Perfect.",
    coffee: "Black Coffee, Single Origin",
  },
  artisan: {
    name: "Artisan Snob",
    tagline: "You know what you like.",
    coffee: "Pour-Over, Single Origin",
  },
  indulgent: {
    name: "Indulgent Treat",
    tagline: "Coffee is dessert.",
    coffee: "Mocha with Whip",
  },
};

const questions: {
  text: string;
  options: { label: string; key: PersonalityKey }[];
}[] = [
  {
    text: "How do you start your morning?",
    options: [
      { label: "Up before dawn, first one out the door", key: "bold" },
      { label: "Slow ritual — stretch, breathe, ease in", key: "zen" },
      { label: "Exactly the same routine, perfected over years", key: "artisan" },
      { label: "Snooze twice, then treat myself gently awake", key: "indulgent" },
    ],
  },
  {
    text: "What does your ideal weekend look like?",
    options: [
      { label: "Hiking a new trail or trying something extreme", key: "bold" },
      { label: "A quiet afternoon with a book and no plans", key: "zen" },
      { label: "A farmers market, then cooking something obscure", key: "artisan" },
      { label: "Brunch with friends and a long dessert menu", key: "indulgent" },
    ],
  },
  {
    text: "How do you handle a high-pressure deadline?",
    options: [
      { label: "Lock in, power through — I thrive under pressure", key: "bold" },
      { label: "Take a breath, prioritize, keep it calm", key: "zen" },
      { label: "Make a precise plan and execute it flawlessly", key: "artisan" },
      { label: "Comfort snacks and powering through with vibes", key: "indulgent" },
    ],
  },
  {
    text: "Pick a travel style.",
    options: [
      { label: "Solo backpacking with no fixed itinerary", key: "bold" },
      { label: "One destination, minimal luggage, total immersion", key: "zen" },
      { label: "Boutique hotels and researched local spots only", key: "artisan" },
      { label: "All-inclusive with a spa and room service", key: "indulgent" },
    ],
  },
  {
    text: "Your coffee order at a new café:",
    options: [
      { label: "Whatever's strongest on the menu", key: "bold" },
      { label: "Plain black — whatever's freshest", key: "zen" },
      { label: "I ask about the origin and roast date first", key: "artisan" },
      { label: "Something with chocolate or caramel, please", key: "indulgent" },
    ],
  },
  {
    text: "How do people describe you?",
    options: [
      { label: "Intense, driven, always on the move", key: "bold" },
      { label: "Calm, grounded, low-drama", key: "zen" },
      { label: "Particular, passionate, high standards", key: "artisan" },
      { label: "Fun, warm, always up for a good time", key: "indulgent" },
    ],
  },
];

function tally(answers: PersonalityKey[]): PersonalityKey {
  const counts: Record<PersonalityKey, number> = {
    bold: 0,
    zen: 0,
    artisan: 0,
    indulgent: 0,
  };
  for (const key of answers) {
    counts[key]++;
  }
  return (Object.keys(counts) as PersonalityKey[]).reduce((a, b) =>
    counts[a] >= counts[b] ? a : b
  );
}

export default function Home() {
  const [screen, setScreen] = useState<"intro" | "quiz" | "result">("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);
  const [selected, setSelected] = useState<PersonalityKey | null>(null);

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelected(null);
  }

  function handleSelect(key: PersonalityKey) {
    setSelected(key);
  }

  function handleNext() {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    if (currentQuestion < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
    } else {
      setAnswers(newAnswers);
      setScreen("result");
    }
  }

  function handleRetake() {
    setScreen("intro");
    setCurrentQuestion(0);
    setAnswers([]);
    setSelected(null);
  }

  const result =
    screen === "result" ? personalities[tally(answers)] : null;

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        {screen === "intro" && (
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <p className="text-zinc-400 text-sm tracking-widest uppercase">
                Basecamp Coffee
              </p>
              <h1 className="text-5xl font-bold text-white leading-tight tracking-tight">
                What&apos;s Your Coffee Personality?
              </h1>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Six questions. One perfect cup. Find your match.
              </p>
            </div>
            <button
              onClick={handleStart}
              className="w-fit bg-white text-black text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-zinc-200 transition-colors"
            >
              Take the Quiz
            </button>
          </div>
        )}

        {screen === "quiz" && (
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <p className="text-zinc-600 text-sm tracking-widest uppercase">
                {currentQuestion + 1} / {questions.length}
              </p>
              <div className="flex gap-1">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className={`h-0.5 flex-1 ${
                      i <= currentQuestion ? "bg-white" : "bg-zinc-800"
                    }`}
                  />
                ))}
              </div>
            </div>

            <h2 className="text-2xl font-semibold text-white leading-snug">
              {questions[currentQuestion].text}
            </h2>

            <div className="flex flex-col gap-3">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option.key}
                  onClick={() => handleSelect(option.key)}
                  className={`text-left px-5 py-4 border text-sm leading-relaxed transition-colors ${
                    selected === option.key
                      ? "border-white text-white"
                      : "border-zinc-800 text-zinc-400 hover:border-white hover:text-white"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={selected === null}
              className={`w-fit text-sm font-semibold tracking-widest uppercase px-8 py-4 transition-colors ${
                selected !== null
                  ? "bg-white text-black hover:bg-zinc-200"
                  : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
              }`}
            >
              {currentQuestion < questions.length - 1 ? "Next" : "See My Result"}
            </button>
          </div>
        )}

        {screen === "result" && result && (
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
              <p className="text-zinc-400 text-sm tracking-widest uppercase">
                Your Coffee Personality
              </p>
              <h1 className="text-5xl font-bold text-white leading-tight tracking-tight">
                {result.name}
              </h1>
              <p className="text-zinc-400 text-lg">{result.tagline}</p>
            </div>

            <div className="border border-zinc-800 px-6 py-5 flex flex-col gap-1">
              <p className="text-zinc-600 text-xs tracking-widest uppercase">
                Your Cup
              </p>
              <p className="text-white text-xl font-semibold">{result.coffee}</p>
            </div>

            <button
              onClick={handleRetake}
              className="w-fit border border-zinc-800 text-zinc-400 text-sm tracking-widest uppercase px-8 py-4 hover:border-white hover:text-white transition-colors"
            >
              Retake Quiz
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
