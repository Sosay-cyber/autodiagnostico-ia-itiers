import { ArrowRight, Lock } from "lucide-react";
import { MATURITY_LEVELS } from "../data/assessment";
import { ItiersLogo } from "./ItiersLogo";

interface WelcomeViewProps {
  onStart: () => void;
  onOpenPresenter: () => void;
}

export function WelcomeView({ onStart, onOpenPresenter }: WelcomeViewProps) {
  return (
    <div className="min-h-svh flex flex-col bg-white">
      <header className="w-full border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <ItiersLogo className="h-8 sm:h-9 w-auto" />
          <span className="text-xs sm:text-sm text-gray-500">
            Procesos claros. Empresa ágil
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 animate-step-in">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-[#2B2B2B] tracking-tight leading-[1.08] text-balance">
                Autodiagnóstico de automatización e IA
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#4D4D4D] leading-relaxed max-w-xl">
                En 10 preguntas rápidas vas a saber qué procesos podés automatizar hoy en tu empresa (con o sin IA) y por mail recibirás recomendaciones de mejora para trabajar con tu equipo.
              </p>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onStart}
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-itiers-orange hover:bg-itiers-orange-hover text-white font-semibold text-base shadow-sm transition-colors cursor-pointer"
                >
                  Comenzar diagnóstico
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="mt-3 text-xs text-gray-500">10 preguntas</p>
              </div>
            </div>

            <div className="lg:col-span-5 animate-step-in">
              <div className="rounded-2xl border border-gray-200 bg-itiers-surface/60 p-6 sm:p-7">
                <p className="text-xs font-semibold text-gray-500 mb-4">
                  Niveles de evaluación
                </p>
                <div className="divide-y divide-gray-200">
                  {MATURITY_LEVELS.map((lvl) => {
                    const isTop = lvl.level === 4;
                    return (
                      <div
                        key={lvl.level}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`text-xs font-semibold tabular-nums ${
                              isTop ? "text-itiers-orange" : "text-gray-400"
                            }`}
                          >
                            0{lvl.level}
                          </span>
                          <span
                            className={`text-sm font-semibold truncate ${
                              isTop ? "text-[#2B2B2B]" : "text-[#4D4D4D]"
                            }`}
                          >
                            {lvl.name}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 tabular-nums shrink-0">
                          {lvl.minScore}–{lvl.maxScore} pts
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-12 flex items-center justify-end">
          <button
            type="button"
            onClick={onOpenPresenter}
            aria-label="Acceso presentador"
            title="Modo Presentador"
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
