#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getCurrentDatetime } from "./tools/datetime.js";
import { getServerInfo } from "./tools/server-info.js";
import { calculateDateDiff } from "./tools/date-diff.js";

const server = new McpServer({
  name: "my-first-mcp",
  version: "1.0.0",
});

// Tool 1: get_current_datetime
server.registerTool(
  "get_current_datetime",
  {
    description: "Retorna a data e hora atual no formato ISO 8601",
    inputSchema: {
      timezone: z
        .string()
        .optional()
        .describe("Fuso horário IANA (ex: UTC, America/Sao_Paulo). Padrão: UTC"),
    },
  },
  (params) => getCurrentDatetime(params)
);

// Tool 2: get_server_info
server.registerTool(
  "get_server_info",
  { description: "Retorna informações sobre o servidor MCP" },
  () => getServerInfo()
);

// Tool 3: calculate_date_diff
server.registerTool(
  "calculate_date_diff",
  {
    description: "Calcula a diferença entre duas datas",
    inputSchema: {
      date1: z.string().describe("Primeira data (ISO 8601 ou YYYY-MM-DD)"),
      date2: z.string().describe("Segunda data (ISO 8601 ou YYYY-MM-DD)"),
    },
  },
  (params) => calculateDateDiff(params)
);

// Connect via stdio
const transport = new StdioServerTransport();
await server.connect(transport);

// Exit when stdin is closed
process.stdin.on("close", () => {
  process.exit(0);
});
