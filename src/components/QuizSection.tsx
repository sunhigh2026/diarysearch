import { useState } from 'react';
import { ArrowLeft, Compass, RotateCcw, Sparkles } from 'lucide-react';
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
      <div className="rounded-3xl border border-[#E6DFD3] bg-[#F3EDE3] p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#2F6F5E] shadow-xs">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              3問・30秒タイプ診断
            </div>
            <h2
              id="quiz-heading"
              className="font-display mt-3 text-2xl font-bold leading-snug text-[#24201B] sm:text-3xl"
            >
              迷ったらここから。
              <br />
              あなたに合う書き方を診断
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
              残し方・データ保存・始めやすさの3つを選ぶだけで、条件に合う日記アプリが一覧に自動セットされます。
            </p>

            {/* Step progress indicator */}
            <div className="mt-6 flex items-center gap-2" aria-label="診断ステップ">
              {QUIZ_QUESTIONS.map((q, idx) => {
                const active = idx === step;
                const done = Boolean(answers[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setStep(idx)}
                    className={`h-2 flex-1 rounded-full transition-colors ${
                      active
                        ? 'bg-[#C85A32]'
                        : done
                          ? 'bg-[#2F6F5E]'
                          : 'bg-[#DED5C7]'
                    }`}
                    aria-label={`${q.stepLabel}へ戻る`}
                  />
                );
              })}
            </div>

            {isQuizApplied && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl border border-[#CBE0D6] bg-white px-4 py-3 text-sm">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#2F6F5E]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  診断結果：{matchedCount}件ヒット中
                </span>
                <button
                  type="button"
                  id="quiz-reset-inline"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#AE4924] underline underline-offset-2 hover:text-[#24201B]"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  1タップでリセット
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-num text-xs font-bold tracking-wider text-[#C85A32]">
                  {currentQuestion.stepLabel}
                </span>
                <div className="flex items-center gap-2">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => prev - 1)}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[#5C544B] hover:bg-[#F3EDE3]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      前の質問
                    </button>
                  )}
                  {(Object.keys(answers).length > 0 || isQuizApplied) && (
                    <button
                      type="button"
                      onClick={handleRestart}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-[#8A8075] hover:bg-[#F3EDE3] hover:text-[#24201B]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      最初から
                    </button>
                  )}
                </div>
              </div>

              <h3 className="mt-2 text-lg font-bold text-[#24201B] sm:text-xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {currentQuestion.options.map((opt) => {
                  const isPicked = answers[currentQuestion.id] === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      id={`quiz-${currentQuestion.id}-${opt.id}`}
                      onClick={() => handleSelect(currentQuestion.id, opt.id)}
                      className={`group rounded-2xl border px-4 py-3.5 text-left transition-all ${
                        isPicked
                          ? 'border-[#C85A32] bg-[#FCEEE8]'
                          : 'border-[#E6DFD3] bg-[#FAF7F2] hover:border-[#C85A32] hover:bg-white'
                      }`}
                    >
                      <span className="block text-sm font-bold text-[#24201B] group-hover:text-[#AE4924]">
                        {opt.label}
                      </span>
                      <span className="mt-1 block text-xs text-[#6B6258]">{opt.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
