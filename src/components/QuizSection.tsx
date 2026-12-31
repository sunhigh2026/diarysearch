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
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="rounded-[var(--r-card)] bg-[var(--card)] p-6 shadow-[var(--shadow)] sm:p-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="font-num inline-flex items-center rounded-[var(--r-chip)] bg-[var(--accent-soft)] px-3 py-1 text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
                3問・30秒タイプ診断
              </span>
              <h2
                id="quiz-heading"
                className="font-display mt-4 text-[24px] font-bold leading-[1.3] text-[var(--ink)]"
              >
                迷ったらここから。
                <br />
                あなたに合う書き方を診断
              </h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[var(--ink-2)]">
                残し方・データ保存・始めやすさの3つを選ぶだけで、条件に合う日記アプリが一覧に自動セットされます。
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div>
                <div className="font-num mb-2 flex items-center justify-between text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
                  <span>STEP {step + 1} / {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div
                  className="h-2 w-full overflow-hidden rounded-[var(--r-chip)] bg-[var(--paper)]"
                  aria-label="診断ステップ"
                >
                  <div
                    className="h-full rounded-[var(--r-chip)] bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <div className="mt-3 flex gap-3">
                  {QUIZ_QUESTIONS.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setStep(idx)}
                      className={`font-num border-0 bg-transparent text-[13px] font-medium leading-[1.3] transition-colors ${
                        idx === step
                          ? 'font-semibold text-[var(--ink)]'
                          : answers[q.id]
                            ? 'text-[var(--accent)] hover:underline'
                            : 'text-[var(--ink-3)] hover:text-[var(--ink-2)]'
                      }`}
                    >
                      {q.stepLabel}
                    </button>
                  ))}
                </div>
              </div>

              {isQuizApplied && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--r-btn)] bg-[var(--accent-soft)] px-4 py-3 text-[13px] leading-[1.3]">
                  <span className="font-num font-semibold text-[var(--ink)]">
                    診断結果：{matchedCount}件ヒット中
                  </span>
                  <button
                    type="button"
                    id="quiz-reset-inline"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1 border-0 bg-transparent font-medium text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    1タップでリセット
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="font-num text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
                {currentQuestion.stepLabel}
              </span>
              <div className="flex items-center gap-2">
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => prev - 1)}
                    className="inline-flex items-center gap-1 rounded-[var(--r-btn)] border-0 bg-transparent px-3 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    前の質問
                  </button>
                )}
                {(Object.keys(answers).length > 0 || isQuizApplied) && (
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1 rounded-[var(--r-btn)] border-0 bg-transparent px-3 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-3)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    最初から
                  </button>
                )}
              </div>
            </div>

            <h3 className="mt-2 text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
              {currentQuestion.question}
            </h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {currentQuestion.options.map((opt) => {
                const isPicked = answers[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    id={`quiz-${currentQuestion.id}-${opt.id}`}
                    onClick={() => handleSelect(currentQuestion.id, opt.id)}
                    className={`group flex flex-col justify-between rounded-[var(--r-btn)] border-0 p-4 text-left transition-colors ${
                      isPicked
                        ? 'bg-[var(--accent-soft)]'
                        : 'bg-[var(--paper)] hover:bg-[var(--accent-soft)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
                        {opt.label}
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
                          isPicked ? 'text-[var(--accent)]' : 'text-[var(--ink-3)] group-hover:text-[var(--accent)]'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-2 text-[13px] leading-[1.75] text-[var(--ink-2)]">
                      {opt.hint}
                    </span>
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
