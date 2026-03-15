import type { ToolResponse, DatetimeResult } from "../types.js";

export interface GetCurrentDatetimeParams {
  timezone?: string;
}

export function getCurrentDatetime(params: GetCurrentDatetimeParams): ToolResponse {
  const timezone = params.timezone ?? "UTC";

  // Validate IANA timezone using Intl.DateTimeFormat
  try {
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
  } catch {
    return {
      content: [{ type: "text", text: `Timezone inválido: "${timezone}". Forneça um identificador IANA válido (ex: "UTC", "America/Sao_Paulo").` }],
      isError: true,
    };
  }

  const now = new Date();

  // Format date/time parts in the requested timezone
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const parts = fmt.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";

  const year = get("year");
  const month = get("month");
  const day = get("day");
  const hour = get("hour") === "24" ? "00" : get("hour");
  const minute = get("minute");
  const second = get("second");

  const datetime = `${year}-${month}-${day}T${hour}:${minute}:${second}`;

  const result: DatetimeResult = { datetime, timezone };

  return {
    content: [{ type: "text", text: JSON.stringify(result) }],
  };
}
