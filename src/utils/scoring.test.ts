import { MATURITY_LEVELS, QUESTIONS } from "../data/assessment";
import type {
  AnswerValue,
  ContactSubmission,
  ContactValidationResult,
  DiagnosticRecord,
  LevelDistributionItem,
  MaturityLevelDefinition,
  QuestionAverageItem,
  RoomSummary,
} from "../types";

export function calculateScore(answers: readonly AnswerValue[]): number {
  return answers.reduce<number>((sum, val) => sum + Number(val || 0), 0);
}

export function getMaturityLevel(score: number): MaturityLevelDefinition {
  const found = MATURITY_LEVELS.find(
    (lvl) => score >= lvl.minScore && score <= lvl.maxScore,
  );
  return found ?? MATURITY_LEVELS[0];
}

export function buildRoomSummary(records: readonly DiagnosticRecord[]): RoomSummary {
  const totalParticipants = records.length;
  const totalScore = records.reduce((acc, r) => acc + Number(r.score || 0), 0);
  const averageScore =
    totalParticipants > 0 ? Number((totalScore / totalParticipants).toFixed(1)) : 0;

  const distribution: LevelDistributionItem[] = MATURITY_LEVELS.map((lvl) => {
    const count = records.filter((r) => r.level === lvl.level).length;
    const percentage =
      totalParticipants > 0 ? Math.round((count / totalParticipants) * 100) : 0;
    return {
      level: lvl.level,
      name: lvl.name,
      label: `Nivel ${lvl.level}: ${lvl.name}`,
      range: `${lvl.minScore}–${lvl.maxScore} pts`,
      count,
      percentage,
      barColor: lvl.barColor,
    };
  });

  const demoCount = records.filter((r) => r.isDemo).length;

  return {
    totalParticipants,
    averageScore,
    distribution,
    demoCount,
  };
}

export function buildQuestionAverages(
  records: readonly DiagnosticRecord[],
): QuestionAverageItem[] {
  const items = QUESTIONS.map((q, idx) => {
    let sum = 0;
    let count = 0;
    for (const r of records) {
      if (Array.isArray(r.answers) && r.answers[idx] !== undefined) {
        sum += Number(r.answers[idx]);
        count++;
      }
    }
    const average = count > 0 ? Number((sum / count).toFixed(1)) : 0;
    return {
      id: q.id,
      shortLabel: q.shortLabel,
      text: q.text,
      average,
      answeredCount: count,
      isLowest: false,
    };
  });

  if (records.length > 0) {
    const sorted = [...items].sort((a, b) => a.average - b.average);
    const lowestIds = new Set(sorted.slice(0, 2).map((item) => item.id));
    for (const item of items) {
      item.isLowest = lowestIds.has(item.id);
    }
  }

  return items;
}

export function validateContact(contact: ContactSubmission): ContactValidationResult {
  const errors: ContactValidationResult["errors"] = {};
  if (!contact.company.trim()) {
    errors.company = "Ingresá el nombre de tu empresa.";
  }
  const emailTrimmed = contact.email.trim();
  if (!emailTrimmed) {
    errors.email = "Ingresá tu email para recibir el diagnóstico.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Ingresá un email válido.";
  }
  if (
    contact.teamSize !== null &&
    (Number.isNaN(contact.teamSize) || contact.teamSize < 1)
  ) {
    errors.teamSize = "Ingresá un número válido.";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function exportRecordsToCsv(records: readonly DiagnosticRecord[]): void {
  const headers = [
    "sessionId",
    "fecha",
    "empresa",
    "email",
    "personas",
    "puntaje",
    "nivel",
    "nombreNivel",
    "P1",
    "P2",
    "P3",
    "P4",
    "P5",
    "P6",
    "P7",
    "P8",
    "P9",
    "P10",
  ];

  const escapeCsv = (v: unknown) => {
    const str = String(v ?? "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = records.map((r) => [
    r.sessionId,
    r.timestamp,
    r.company ?? "",
    r.email ?? "",
    r.teamSize ?? "",
    r.score,
    r.level,
    r.levelName,
    ...Array.from({ length: 10 }, (_, i) => r.answers[i] ?? ""),
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsv).join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `autodiagnostico-ia-pymes-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function generateDemoRecords(): DiagnosticRecord[] {
  const samples: AnswerValue[][] = [
    [0, 1, 0, 0, 1, 1, 1, 0, 0, 1],
    [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
    [1, 2, 1, 1, 1, 1, 2, 1, 1, 1],
    [2, 2, 1, 1, 1, 2, 2, 1, 1, 2],
    [2, 1, 0, 1, 1, 2, 2, 1, 1, 1],
    [2, 2, 2, 2, 2, 2, 2, 1, 2, 2],
    [3, 2, 2, 2, 2, 2, 3, 2, 2, 2],
  ];

  return samples.map((answers, idx) => {
    const score = calculateScore(answers);
    const lvl = getMaturityLevel(score);
    return {
      sessionId: `demo-${idx + 1}`,
      timestamp: new Date().toISOString(),
      answers,
      score,
      level: lvl.level,
      levelName: lvl.name,
      isDemo: true,
    };
  });
}
