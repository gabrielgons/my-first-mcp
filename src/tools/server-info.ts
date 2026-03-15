import type { ToolResponse, ServerInfo } from "../types.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pkg = require("../../package.json") as { version: string; description: string };

const startedAt = new Date().toISOString();

export function getServerInfo(): ToolResponse {
  const info: ServerInfo = {
    name: "@7leirbag/my-first-mcp",
    version: pkg.version,
    description: pkg.description,
    status: "running",
    startedAt,
    tools: ["get_current_datetime", "get_server_info", "calculate_date_diff"],
  };

  return {
    content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
  };
}
