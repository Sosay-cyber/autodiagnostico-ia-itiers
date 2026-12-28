import {
  Download,
  ExternalLink,
  LogOut,
  QrCode,
  RefreshCw,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GOOGLE_SHEET_URL } from "../config";
import {
  addDemoRecordsLocal,
  clearDemoRecordsLocal,
  fetchAllRecords,
  isRemoteMode,
} from "../services/diagnosticsService";
import type { DiagnosticRecord } from "../types";
import {
  buildQuestionAverages,
  buildRoomSummary,
  exportRecordsToCsv,
} from "../utils/scoring";
import { ItiersLogo } from "./ItiersLogo";
import { QrModal } from "./QrModal";

interface PresenterViewProps {
  onExit: () => void;
}

export function PresenterView({ onExit }: PresenterViewProps) {
  const [records, setRecords] = useState<DiagnosticRecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [chartTab, setChartTab] = useState<"levels" | "questions">("levels");
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remote = isRemoteMode();

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchAllRecords();
      setRecords(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar datos.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => {
      void loadData();
    }, 10000);
    return () => clearInterval(id);
  }, [autoRefresh, loadData]);

  const summary = useMemo(() => buildRoomSummary(records), [records]);
  const questionAverages = useMemo(() => buildQuestionAverages(records), [records]);
  const lowestTwo = useMemo(
    () => questionAverages.filter((q) => q.isLowest).slice(0, 2),
    [questionAverages],
  );

  const maxCount = Math.max(1, ...summary.distribution.map((d) => d.count)) + 1;

  return (
    <div className="min-h-svh flex flex-col bg-white">
      <header className="w-full border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <ItiersLogo className="h-8 w-auto" />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsQrOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-itiers-orange hover:bg-itiers-orange-hover text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <QrCode className="w-3.5 h-3.5" />
              Mostrar QR de ingreso
            </button>

            <button
              type="button"
              onClick={() => setAutoRefresh((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                autoRefresh
                  ? "border-itiers-orange bg-[#FFF4EE] text-itiers-orange"
                  : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  autoRefresh ? "bg-itiers-orange animate-pulse" : "bg-gray-300"
                }`}
              />
              Auto-actualizar (10s)
            </button>

            <button
              type="button"
              onClick={() => void loadData()}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
              Actualizar
            </button>

            {GOOGLE_SHEET_URL && (
              <a
                href={GOOGLE_SHEET_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Abrir Google Sheet
              </a>
            )}

            <button
              type="button"
              onClick={() => exportRecordsToCsv(records)}
              disabled={records.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-50 text-xs font-medium text-gray-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Exportar CSV
            </button>

            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-xs font-medium text-gray-700 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full px-5 sm:px-8 py-8">
        {!remote && (
          <div className="mb-6 px-4 py-3 rounded-xl border border-amber-200 bg-amber-50/70 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-amber-900">
              Modo Local activo (sin APPS_SCRIPT_URL). Podés cargar datos de ejemplo para probar la vista en proyector.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRecords(addDemoRecordsLocal())}
                className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-xs font-semibold text-amber-900 hover:bg-amber-100/50 cursor-pointer"
              >
                Cargar 7 de ejemplo
              </button>
              {summary.demoCount > 0 && (
                <button
                  type="button"
                  onClick={() => setRecords(clearDemoRecordsLocal())}
                  className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Limpiar demo
                </button>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 px-4 py-3 rounded-xl border border-red-200 bg-red-50 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-8 border-b border-gray-200">
          <div>
            <p className="text-xs font-medium text-gray-500">Empresas participantes</p>
            <p className="mt-1 text-5xl font-extrabold text-[#2B2B2B] tabular-nums">
              {summary.totalParticipants}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {remote ? "Conectado a Google Sheet" : "Guardado local en navegador"}
            </p>
          </div>

          <div className="md:border-l md:border-gray-200 md:pl-8">
            <p className="text-xs font-medium text-gray-500">Puntaje promedio de la sala</p>
            <p className="mt-1 text-5xl font-extrabold text-itiers-orange tabular-nums">
              {summary.averageScore}
              <span className="text-2xl font-bold text-gray-400"> / 30</span>
            </p>
            <p className="mt-1 text-xs text-gray-400">
              Promedio general sobre 10 preguntas de automatización e IA
            </p>
          </div>
        </div>

        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-lg font-extrabold text-[#2B2B2B]">
                {chartTab === "levels"
                  ? "Distribución por nivel de madurez"
                  : "Promedio por pregunta (escala 0 a 3)"}
              </h2>
              {records.length > 0 && lowestTwo.length > 0 && (
                <span className="text-xs text-gray-500">
                  2 más bajas:{" "}
                  <strong className="text-itiers-orange">
                    {lowestTwo
                      .map((q) => `${q.shortLabel} (${q.average})`)
                      .join(" · ")}
                  </strong>
                </span>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-gray-200 p-1 bg-gray-50">
              <button
                type="button"
                onClick={() => setChartTab("levels")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  chartTab === "levels"
                    ? "bg-white text-[#2B2B2B] shadow-xs"
                    : "text-gray-500 hover:text-[#2B2B2B]"
                }`}
              >
                Distribución por nivel
              </button>
              <button
                type="button"
                onClick={() => setChartTab("questions")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  chartTab === "questions"
                    ? "bg-white text-[#2B2B2B] shadow-xs"
                    : "text-gray-500 hover:text-[#2B2B2B]"
                }`}
              >
                Promedio por pregunta
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
            <div className="h-72 w-full">
              {chartTab === "levels" ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={summary.distribution}
                    layout="vertical"
                    margin={{ top: 8, right: 64, left: 20, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#ECECEC" />
                    <XAxis
                      type="number"
                      domain={[0, maxCount]}
                      allowDecimals={false}
                      tick={{ fontSize: 12, fill: "#666666" }}
                    />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={195}
                      tick={{ fontSize: 12, fill: "#2B2B2B", fontWeight: 600 }}
                    />
                    <Tooltip
                      formatter={(val) => [`${val} empresas`, "Cantidad"]}
                    />
                    <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={30}>
                      {summary.distribution.map((entry) => (
                        <Cell key={entry.level} fill={entry.barColor} />
                      ))}
                      <LabelList
                        dataKey="count"
                        position="right"
                        formatter={(val: unknown) => {
                          const n = Number(val ?? 0);
                          const pct =
                            summary.totalParticipants > 0
                              ? Math.round((n / summary.totalParticipants) * 100)
                              : 0;
                          return n > 0 ? `${n} (${pct}%)` : "";
                        }}
                        style={{ fill: "#2B2B2B", fontSize: 12, fontWeight: 700 }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={questionAverages}
                    margin={{ top: 16, right: 16, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ECECEC" />
                    <XAxis
                      dataKey="shortLabel"
                      tick={{ fontSize: 12, fill: "#2B2B2B", fontWeight: 600 }}
                    />
                    <YAxis
                      domain={[0, 3]}
                      ticks={[0, 1, 2, 3]}
                      tick={{ fontSize: 12, fill: "#666666" }}
                    />
                    <Tooltip
                      formatter={(val) => [`${val} / 3`, "Promedio"]}
                      labelFormatter={(label) => {
                        const found = questionAverages.find((q) => q.shortLabel === label);
                        return found ? `${found.shortLabel}: ${found.text}` : String(label);
                      }}
                    />
                    <Bar dataKey="average" radius={[6, 6, 0, 0]} barSize={32}>
                      {questionAverages.map((q) => (
                        <Cell
                          key={q.id}
                          fill={q.isLowest ? "#FF4F00" : "#4D4D4D"}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {summary.distribution.map((item) => (
              <div
                key={item.level}
                className="rounded-xl border border-gray-200 px-4 py-3.5 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.barColor }}
                    />
                    <span className="text-xs font-bold text-[#2B2B2B]">
                      Nivel {item.level}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-gray-500 truncate">{item.name}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-extrabold text-[#2B2B2B] leading-none tabular-nums">
                    {item.count}
                  </p>
                  <p className="mt-1 text-[11px] text-gray-400 tabular-nums">
                    {item.percentage}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </div>
  );
}
