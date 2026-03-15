import type { ToolResponse, DateDiffResult } from "../types.js";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;

function isValidDate(dateString: string): boolean {
  if (!DATE_PATTERN.test(dateString)) return false;
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}

export function calculateDateDiff(params: { date1: string; date2: string }): ToolResponse {
  const { date1, date2 } = params;

  if (!isValidDate(date1)) {
    return {
      content: [{
        type: "text",
        text: `Erro: "date1" é inválida ("${date1}"). Use o formato ISO 8601 (YYYY-MM-DDTHH:MM:SS) ou data simples (YYYY-MM-DD).`,
      }],
      isError: true,
    };
  }

  if (!isValidDate(date2)) {
    return {
      content: [{
        type: "text",
        text: `Erro: "date2" é inválida ("${date2}"). Use o formato ISO 8601 (YYYY-MM-DDTHH:MM:SS) ou data simples (YYYY-MM-DD).`,
      }],
      isError: true,
    };
  }

  const d1 = new Date(date1);
  const d2 = new Date(date2);

  const totalMinutes = Math.floor(Math.abs(d2.getTime() - d1.getTime()) / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const remaining = totalMinutes % (60 * 24);
  const hours = Math.floor(remaining / 60);
  const minutes = Math.floor(remaining % 60);

  const result: DateDiffResult = { days, hours, minutes, totalMinutes };

  return {
    content: [{ type: "text", text: JSON.stringify(result) }],
  };
}
