/** Resposta padrão de uma tool MCP */
export interface ToolResponse {
  [key: string]: unknown;
  content: Array<{ type: "text"; text: string }>;
  isError?: boolean;
}

/** Resultado de get_current_datetime */
export interface DatetimeResult {
  datetime: string;   // ISO 8601: "2024-01-15T14:30:00"
  timezone: string;   // ex: "UTC", "America/Sao_Paulo"
}

/** Resultado de get_server_info */
export interface ServerInfo {
  name: string;
  version: string;
  description: string;
  status: "running";
  startedAt: string;  // ISO 8601
  tools: string[];
}

/** Resultado de calculate_date_diff */
export interface DateDiffResult {
  days: number;
  hours: number;
  minutes: number;
  totalMinutes: number;
}
