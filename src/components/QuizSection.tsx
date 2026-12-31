import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../config/taxonomy';
import type { CatalogFilterState } from '../types/diary';
import { buildFilterFromQuizAnswers } from '../utils/filterApps';

interface QuizSectionProps {
  onComplete: (nextFilters: CatalogFilterState) => void;
  onResetQuiz: () => void;
  isQuizApplied: boolean;
  matchedCount: number;
}

export function QuizSection({
  onComplete,
  onResetQuiz,
  isQuizApplied,
  matchedCount,
}: QuizSectionProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<'q1' | 'q2' | 'q3', string>>>({});

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progressPercent = ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  const handleSelect = (questionId: 'q1' | 'q2' | 'q3', optionId: string) => {
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep((prev) => prev + 1);
      return;
    }

    const nextFilters = buildFilterFromQuizAnswers(nextAnswers);
    onComplete(nextFilters);
  };

  const handleRestart = () => {
    setAnswers({});
    setStep(0);
    onResetQuiz();
  };

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-heading"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      {/* Clean Bento UI frame */}
      <div className="rounded-2xl border border-zinc-200/80 bg-zinc-100/70 p-2 sm:p-2.5">
        <div className="grid gap-2 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <span className="font-num inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                3問・30秒タイプ診断
              </span>
              <h2
                id="quiz-heading"
                className="font-display mt-4 text-2xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-[28px]"
              >
                迷ったらここから。
                <br />
                あなたに合う書き方を診断
              </h2>
              <p className="mt-3 text-[13px] leading-relaxed text-zinc-600 sm:text-sm">
                残し方・データ保存・始めやすさの3つを選ぶだけで、条件に合う日記アプリが一覧に自動セットされます。
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {/* Sleek single-line progress bar */}
              <div>
                <div className="font-num mb-2 flex items-center justify-between text-[11px] font-medium text-zinc-500">
                  <span>STEP {step + 1} / {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-100" aria-label="診断ステップ">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="mt-2 flex gap-2">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setStep(idx)}
                      className={`font-num text-[11px] font-medium transition-colors ${
                        idx === step
                          ? 'text-zinc-950'
                          : answers[q.id]
                            ? 'text-blue-600 hover:underline'
                            : 'text-zinc-400 hover:text-zinc-600'
                      }`}
                    >
                      {q.stepLabel}
                    </button>
                  ))}
                </div>
              </div>

              {isQuizApplied && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200/80 bg-blue-50/60 px-3.5 py-2.5 text-xs">
                  <span className="font-num font-semibold text-blue-700">
                    診断結果：{matchedCount}件ヒット中
                  </span>
                  <button
                    type="button"
                    id="quiz-reset-inline"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1 font-medium text-zinc-700 underline underline-offset-2 hover:text-zinc-950"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    1タップでリセット
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="font-num text-[11px] font-semibold uppercase tracking-[0.08em] text-blue-600">
                {currentQuestion.stepLabel}
              </span>
              <div className="flex items-center gap-1.5">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => prev - 1)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    前の質問
                  </button>
                )}
                {(Object.keys(answers).length > 0 || isQuizApplied) && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    最初から
                  </button>
                )}
              </div>
            </div>

            <h3 className="mt-2.5 text-lg font-semibold tracking-tight text-zinc-950 sm:text-xl">
              {currentQuestion.question}
            </h3>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const isPicked = answers[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    id={`quiz-${currentQuestion.id}-${opt.id}`}
                    onClick={() => handleSelect(currentQuestion.id, opt.id)}
                    className={`group flex flex-col justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-150 ${
                      isPicked
                        ? 'border-blue-600 bg-blue-50/40 ring-1 ring-blue-600/15'
                        : 'border-zinc-200 bg-white hover:border-zinc-900 hover:bg-zinc-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-950">
                        {opt.label}
                      </span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                          isPicked ? 'text-blue-600' : 'text-zinc-300 group-hover:text-zinc-900'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-1 text-xs text-zinc-500">{opt.hint}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
