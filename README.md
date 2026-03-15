# my-first-mcp

Servidor MCP (Model Context Protocol) educacional com tools de data/hora.

> **Nota de migração:** o projeto foi originalmente escrito em TypeScript e publicado no npm como `@7leirbag/my-first-mcp`. A implementação atual é em Python, publicada no PyPI como `my-first-mcp` e consumida via `uvx`.

---

## Como o MCP funciona

O Model Context Protocol define um padrão de comunicação entre um **cliente** (ex: Kiro, Claude Desktop) e um **servidor** que expõe ferramentas (tools). A comunicação acontece via **JSON-RPC 2.0** sobre **stdio**: o cliente inicia o processo do servidor e troca mensagens pelo stdin/stdout.

```
Cliente MCP (Kiro)
    │
    │  stdin  →  JSON-RPC request
    ▼
Processo Python (my-first-mcp)
    │
    │  stdout →  JSON-RPC response
    ▼
Cliente MCP (Kiro)
```

---

## Estrutura do projeto

```
my-first-mcp/
├── py/
│   ├── my_first_mcp/
│   │   ├── server.py            # Entry point: instancia o servidor e registra as tools
│   │   └── tools/
│   │       ├── datetime_tool.py # Tool: get_current_datetime
│   │       ├── date_diff.py     # Tool: calculate_date_diff
│   │       └── server_info.py   # Tool: get_server_info
│   └── pyproject.toml
└── .pypirc.example
```

---

## Por que migrar para Python?

A versão TypeScript cumpriu seu papel educacional — demonstrou o ciclo completo de desenvolvimento de um MCP server com tipagem estática, build e publicação no npm. A migração para Python foi feita por:

- **`uvx`**: permite consumir o pacote diretamente do PyPI sem instalação prévia, assim como o `npx` faz com o npm
- **`zoneinfo`**: suporte nativo a timezones IANA no Python 3.9+, sem dependências externas (além do `tzdata` no Windows)
- **`FastMCP`**: API declarativa com decorators, mais concisa que o SDK TypeScript para projetos simples

---

## Configuração no cliente MCP (Kiro)

Em `~/.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "my-first-mcp": {
      "command": "uvx",
      "args": ["my-first-mcp@1.0.1"]
    }
  }
}
```

O `uvx` baixa e executa o pacote diretamente do PyPI. Para fixar uma versão específica, use `my-first-mcp@x.y.z`.

---

## Tools disponíveis

### `get_current_datetime`

Retorna a data e hora atual no formato ISO 8601.

| Parâmetro  | Tipo   | Obrigatório | Padrão | Descrição                          |
|------------|--------|-------------|--------|------------------------------------|
| `timezone` | string | não         | `UTC`  | Identificador IANA do fuso horário |

```json
{ "datetime": "2026-03-15T18:01:16", "timezone": "America/Sao_Paulo" }
```

### `get_server_info`

Retorna metadados do servidor. Sem parâmetros.

```json
{
  "name": "my-first-mcp",
  "version": "1.0.1",
  "status": "running",
  "startedAt": "2026-03-15T21:01:03.638708+00:00",
  "tools": ["get_current_datetime", "get_server_info", "calculate_date_diff"]
}
```

### `calculate_date_diff`

Calcula a diferença absoluta entre duas datas.

| Parâmetro | Tipo   | Obrigatório | Descrição                               |
|-----------|--------|-------------|-----------------------------------------|
| `date1`   | string | sim         | Data no formato ISO 8601 ou YYYY-MM-DD  |
| `date2`   | string | sim         | Data no formato ISO 8601 ou YYYY-MM-DD  |

```json
{ "days": 73, "hours": 0, "minutes": 0, "totalMinutes": 105120 }
```

---

## Desenvolvimento local

```bash
cd py
pip install -e ".[dev]"
my-first-mcp
```

Para publicar uma nova versão:

```bash
cd py
# bumpar versão em pyproject.toml manualmente
Remove-Item -Recurse -Force dist
python -m build
python -m twine upload dist/*
```
