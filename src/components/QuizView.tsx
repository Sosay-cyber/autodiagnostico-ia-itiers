import { ChevronLeft } from "lucide-react";
import { QUESTIONS, TOTAL_QUESTIONS } from "../data/assessment";
import type { AnswerValue } from "../types";
import { ItiersLogo } from "./ItiersLogo";

interface QuizViewProps {
  currentIndex: number;
  answers: Array<AnswerValue | null>;
  onSelectAnswer: (questionIndex: number, value: AnswerValue) => void;
  onAdvance: () => void;
  onBack: () => void;
  onFinish: (finalAnswers: AnswerValue[]) => void;
  isSubmitting: boolean;
}

export function QuizView({
  currentIndex,
  answers,
  onSelectAnswer,
  onAdvance,
  onBack,
  onFinish,
  isSubmitting,
}: QuizViewProps) {
  const question = QUESTIONS[currentIndex];
  const selected = answers[currentIndex];
  const progressPct = ((currentIndex + 1) / TOTAL_QUESTIONS) * 100;

  const handleChoose = (value: AnswerValue) => {
    if (isSubmitting) return;
    onSelectAnswer(currentIndex, value);

    if (currentIndex === TOTAL_QUESTIONS - 1) {
      const completed = answers.map((ans, idx) =>
        idx === currentIndex ? value : (ans ?? 0),
      ) as AnswerValue[];
      setTimeout(() => {
        onFinish(completed);
      }, 180);
    } else {
      setTimeout(() => {
        onAdvance();
      }, 180);
    }
  };

  return (
    <div className="min-h-svh flex flex-col bg-white">
      <header className="w-full border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <ItiersLogo className="h-7 sm:h-8 w-auto" />
          <span className="text-xs sm:text-sm font-medium text-gray-600 tabular-nums">
            Pregunta {currentIndex + 1} de {TOTAL_QUESTIONS}
          </span>
        </div>
        <div className="w-full h-1 bg-gray-100">
          <div
            className="h-full bg-itiers-orange transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div
          key={question.id}
          className="max-w-3xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12 animate-step-in"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#2B2B2B] leading-snug text-balance">
            {question.text}
          </h2>

          <div className="mt-7 space-y-3">
            {question.options.map((opt) => {
              const isSelected = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleChoose(opt.value)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? "border-itiers-orange bg-[#FFF4EE] text-[#2B2B2B] font-semibold"
                      : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/70 text-[#2B2B2B] font-medium"
                  }`}
                >
                  <span className="text-sm sm:text-base">{opt.label}</span>
                  <span
                    className={`w-5 h-5 rounded-full border shrink-0 flex items-center justify-center ${
                      isSelected ? "border-itiers-orange" : "border-gray-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-itiers-orange" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#2B2B2B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Volver
            </button>
            {isSubmitting && (
              <span className="text-xs text-gray-500">Calculando resultado...</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
