import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle
} from 'lucide-react';
import { MCU_QUIZ_QUESTIONS } from '../data';
import { SpotlightCard } from '../components/SpotlightCard';

function getRankBadge(score: number, total: number) {
  const pct = (score / total) * 100;
  if (pct >= 90) return { title: 'Archivist Prime', note: 'Master of Earth-616 and the Multiverse.' };
  if (pct >= 70) return { title: 'Sorcerer Supreme Tier', note: 'Sharp command of timelines and lore.' };
  if (pct >= 50) return { title: 'S.H.I.E.L.D. Field Agent', note: 'Solid grasp of Avengers history.' };
  return { title: 'Avengers Recruit', note: 'Time for a quick Timeline Explorer rewatch!' };
}

export function QuizPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answersLog, setAnswersLog] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);

  const total = MCU_QUIZ_QUESTIONS.length;
  const currentQuestion = MCU_QUIZ_QUESTIONS[currentIdx];
  const hasAnswered = selectedOption !== null;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOption(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) setScore((s) => s + 1);
    setAnswersLog((prev) => [...prev, isCorrect]);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= total) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setScore(0);
    setAnswersLog([]);
    setFinished(false);
  };

  const progressPct = finished
    ? 100
    : Math.round(((currentIdx + (hasAnswered ? 1 : 0)) / total) * 100);

  return (
    <div className="min-h-screen bg-black pb-28">
      <section className="relative border-b border-white/[0.08] bg-[#050507]">
        <div className="vercel-grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono-code flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Live Event Interactive Challenge
              </p>
              <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl">
                MCU Archive Trivia Quiz
              </h1>
            </div>

            <div className="rounded-2xl border border-white/[0.1] bg-zinc-950 px-5 py-3 text-right">
              <p className="font-mono-code text-[10px] text-zinc-500 uppercase">Current Score</p>
              <p className="font-display text-2xl font-extrabold text-white">
                {score} <span className="text-sm font-normal text-zinc-500">/ {total}</span>
              </p>
            </div>
          </div>

          <div className="mt-7 space-y-2">
            <div className="flex justify-between text-xs text-zinc-400">
              <span className="font-mono-code">
                {finished ? 'Quiz Complete' : `Question ${currentIdx + 1} of ${total}`}
              </span>
              <span className="font-mono-code">{progressPct}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#E11D48] to-amber-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pt-12 sm:px-6 lg:px-8">
        {!finished ? (
          <SpotlightCard className="rounded-3xl p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-code rounded-full border border-[#E11D48]/35 bg-[#E11D48]/15 px-3 py-1 text-[11px] font-semibold text-rose-300 uppercase">
                  {currentQuestion.category}
                </span>
                <span className="font-mono-code text-xs text-zinc-500">
                  Difficulty: {currentQuestion.difficulty}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                {currentQuestion.question}
              </h2>

              <div className="grid gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let btnStyle =
                    'border-white/[0.1] bg-white/[0.03] text-zinc-200 hover:border-white/30 hover:bg-white/[0.07]';

                  if (hasAnswered) {
                    if (isCorrect) {
                      btnStyle = 'border-emerald-400 bg-emerald-500/20 text-white';
                    } else if (isSelected && !isCorrect) {
                      btnStyle = 'border-rose-500 bg-rose-500/20 text-rose-200';
                    } else {
                      btnStyle = 'border-white/[0.05] bg-white/[0.01] text-zinc-600';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition ${btnStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-code flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/50 text-xs">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {hasAnswered && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      )}
                      {hasAnswered && isSelected && !isCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="rounded-2xl border border-white/[0.1] bg-black/60 p-5 space-y-3">
                  <p className="text-xs font-bold tracking-wider uppercase">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <span className="text-emerald-400">Correct Answer</span>
                    ) : (
                      <span className="text-rose-400">Incorrect Answer</span>
                    )}
                  </p>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {currentQuestion.explanation}
                  </p>
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200"
                    >
                      <span>{currentIdx + 1 >= total ? 'View Final Results' : 'Next Question'}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </SpotlightCard>
        ) : (
          <SpotlightCard className="rounded-3xl p-8 text-center">
            {(() => {
              const rank = getRankBadge(score, total);
              const incorrectCount = total - score;
              return (
                <div className="space-y-6">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E11D48]/40 bg-[#E11D48]/15 text-[#E11D48]">
                    <Award className="h-8 w-8" />
                  </div>
                  <div>
                    <p className="font-mono-code text-xs tracking-[0.2em] text-amber-400 uppercase">
                      Archive Evaluation Complete
                    </p>
                    <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                      {rank.title}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">{rank.note}</p>
                  </div>

                  <div className="mx-auto grid max-w-md grid-cols-3 gap-3 rounded-2xl border border-white/[0.08] bg-black/60 p-4">
                    <div>
                      <p className="font-display text-2xl font-bold text-white">
                        {score}/{total}
                      </p>
                      <p className="font-mono-code text-[10px] text-zinc-500 uppercase">Score</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-emerald-400">{score}</p>
                      <p className="font-mono-code text-[10px] text-zinc-500 uppercase">Correct</p>
                    </div>
                    <div>
                      <p className="font-display text-2xl font-bold text-rose-400">
                        {incorrectCount}
                      </p>
                      <p className="font-mono-code text-[10px] text-zinc-500 uppercase">
                        Incorrect
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center gap-2">
                    {answersLog.map((ok, i) => (
                      <span
                        key={i}
                        className={`font-mono-code flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                          ok
                            ? 'border-emerald-500/40 bg-emerald-500/20 text-emerald-300'
                            : 'border-rose-500/40 bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {i + 1}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold text-black transition hover:bg-zinc-200"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Restart Quiz</span>
                    </button>
                    <Link
                      to="/timeline"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-xs font-bold text-white transition hover:bg-white/[0.1]"
                    >
                      <span>Explore Timeline</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })()}
          </SpotlightCard>
        )}
      </section>
    </div>
  );
}
