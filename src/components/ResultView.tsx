import { CheckCircle2, Lock, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ContactSubmission, DiagnosticRecord } from "../types";
import { getMaturityLevel, validateContact } from "../utils/scoring";
import { ItiersLogo } from "./ItiersLogo";

interface ResultViewProps {
  record: DiagnosticRecord;
  onSubmitContact: (contact: ContactSubmission) => Promise<void>;
  onRestart: () => void;
  onOpenPresenter: () => void;
}

export function ResultView({
  record,
  onSubmitContact,
  onRestart,
  onOpenPresenter,
}: ResultViewProps) {
  const levelDef = getMaturityLevel(record.score);

  const [company, setCompany] = useState(record.company ?? "");
  const [email, setEmail] = useState(record.email ?? "");
  const [teamSizeRaw, setTeamSizeRaw] = useState(
    record.teamSize ? String(record.teamSize) : "",
  );
  const [errors, setErrors] = useState<{
    company?: string;
    email?: string;
    teamSize?: string;
  }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const parsedTeamSize =
      teamSizeRaw.trim() === "" ? null : Number(teamSizeRaw.trim());

    const payload: ContactSubmission = {
      company,
      email,
      teamSize: parsedTeamSize,
    };

    const validation = validateContact(payload);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setIsSending(true);
    try {
      await onSubmitContact(payload);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "No pudimos enviar el correo. Intentá nuevamente.",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-svh flex flex-col bg-white">
      <header className="w-full border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <ItiersLogo className="h-7 sm:h-8 w-auto" />
          <button
            type="button"
            onClick={onRestart}
            className="text-xs sm:text-sm text-gray-500 hover:text-[#2B2B2B] transition-colors cursor-pointer"
          >
            Nuevo diagnóstico
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-5 sm:px-8 py-8 sm:py-12 animate-step-in">
        <p className="text-sm font-semibold text-itiers-orange tabular-nums">
          Tu puntaje: {record.score} / 30
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#2B2B2B] leading-tight text-balance">
          Tu empresa se encuentra en el Nivel {levelDef.level}: {levelDef.name}
        </h1>

        <div className="mt-7 rounded-2xl border border-gray-200 bg-itiers-surface/60 p-6 sm:p-7">
          <h2 className="text-sm font-bold text-[#2B2B2B] mb-4">Próximos pasos</h2>
          <ol className="space-y-3.5">
            {levelDef.nextSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-md bg-itiers-orange text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm text-[#4D4D4D] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
          {record.contactSubmitted ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="w-10 h-10 text-itiers-orange mx-auto" />
              <h3 className="mt-3 text-lg font-bold text-[#2B2B2B]">
                ¡Diagnóstico enviado a tu mail!
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Revisá tu casilla ({record.email}) para ver la radiografía completa y
                compartirla con tu equipo.
              </p>
            </div>
          ) : (
            <form onSubmit={(e) => void handleSubmit(e)} noValidate>
              <div className="flex items-start gap-2.5 mb-5">
                <Mail className="w-5 h-5 text-itiers-orange shrink-0 mt-0.5" />
                <h3 className="text-base font-bold text-[#2B2B2B] leading-snug">
                  ¿Querés recibir el diagnóstico completo por mail para compartirlo con tu
                  equipo?
                </h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1.5">
                    Empresa *
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de tu empresa"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#2B2B2B] placeholder:text-gray-400"
                  />
                  {errors.company && (
                    <p className="mt-1 text-xs text-red-600">{errors.company}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#2B2B2B] placeholder:text-gray-400"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2B2B2B] mb-1.5">
                    Cantidad de personas en la empresa{" "}
                    <span className="font-normal text-gray-400">(opcional)</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={teamSizeRaw}
                    onChange={(e) => setTeamSizeRaw(e.target.value)}
                    placeholder="Ej. 15"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm text-[#2B2B2B] placeholder:text-gray-400"
                  />
                  {errors.teamSize && (
                    <p className="mt-1 text-xs text-red-600">{errors.teamSize}</p>
                  )}
                </div>

                {submitError && (
                  <p className="text-xs text-red-600">{submitError}</p>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-3.5 rounded-xl bg-itiers-orange hover:bg-itiers-orange-hover disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  {isSending ? "Enviando..." : "Enviar diagnóstico a mi mail"}
                </button>

                <p className="text-[11px] text-center text-gray-400">
                  Al enviar tus datos aceptás que Itiers te contacte por este diagnóstico.
                </p>
              </div>
            </form>
          )}
        </div>
      </main>

      <footer className="w-full border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 h-12 flex items-center justify-end">
          <button
            type="button"
            onClick={onOpenPresenter}
            aria-label="Acceso presentador"
            className="p-2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}
