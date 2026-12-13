# solhaus mcp

[![ci](https://github.com/vuolo/solhaus-mcp/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/vuolo/solhaus-mcp/actions/workflows/ci.yml)
[![codeql](https://github.com/vuolo/solhaus-mcp/actions/workflows/codeql.yml/badge.svg?branch=main)](https://github.com/vuolo/solhaus-mcp/actions/workflows/codeql.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![npm @solhaus/mcp](https://img.shields.io/npm/v/@solhaus/mcp.svg?label=%40solhaus%2Fmcp)](https://www.npmjs.com/package/@solhaus/mcp)

Read-only Solana safety and onboarding for AI agents. One MCP server, four cited checks, zero wallet exposure. It never asks for a wallet, a seed phrase, or a signature.

- Site: https://solhaus.dev
- Docs: https://solhaus.dev/docs
- Hosted MCP endpoint: https://mcp.solhaus.dev

> **Not affiliated:** solhaus is an independent, read-only Solana safety and onboarding MCP server. It has no token and is not affiliated with solhaus.fun or the $solhaus token.

## What it checks

| Tool | What you get |
| --- | --- |
| `check_token_risk` | Mint and freeze authority, holder concentration, and LP lock signals for a Solana mint. Public RugCheck data, plus Helius and GoPlus when you set keys. |
| `check_launchpad_site` | Phishing and lookalike signals, curated high-risk domains, redirects, and domain age for a launchpad or token creator site. Private and local URLs are blocked. |
| `verify_fee_claims` | Compares a fee or payout sentence to a dated dataset of published fee docs for pump.fun, Raydium, Jupiter, Meteora, and Moonshot. |
| `get_safe_onboarding_guide` | Plain English, read-only steps for exploring tokens, vetting a launchpad, or setting up an AI agent. |

Every success response is JSON with `verdict`, `summary`, `confidence`, `citations`, `freshness`, `readOnly: true`, and `data`. No LLM runs on the server. This is not financial advice. Full details in [docs/tools.md](./docs/tools.md).

## Quickstart

### Hosted remote MCP (no install)

Point any client that speaks Streamable HTTP at:

```
https://mcp.solhaus.dev
```

(`https://mcp.solhaus.dev/mcp` works too.) Example config for clients that take a URL:

```json
{
  "mcpServers": {
    "solhaus": { "url": "https://mcp.solhaus.dev" }
  }
}
```

### Local stdio with npx

```bash
npx -y @solhaus/mcp
```

```json
{
  "mcpServers": {
    "solhaus": { "command": "npx", "args": ["-y", "@solhaus/mcp"] }
  }
}
```

### The solhaus CLI

```bash
npx -y @solhaus/cli              # stdio MCP server (default)
npx -y @solhaus/cli http         # Streamable HTTP on 127.0.0.1:8787 (/mcp and /health)
npx -y @solhaus/cli http --port 9000 --host 0.0.0.0
npx -y @solhaus/cli --help
```

`npx -y solhaus-mcp` is a short alias for `@solhaus/mcp`.

## Environment (all optional)

| Variable | Purpose |
| --- | --- |
| `HELIUS_API_KEY`, `GOPLUS_API_KEY` | Extra token risk inputs. Skipped when unset. |
| `RUGCHECK_API_BASE` | Defaults to https://api.rugcheck.xyz. |
| `PORT`, `HOST` | HTTP transport. Defaults 8787 and 127.0.0.1. |
| `SOLHAUS_CORS_ORIGIN`, `SOLHAUS_TIMEOUT_MS`, `SOLHAUS_TRUST_PROXY`, `SOLHAUS_RATE_LIMIT`, `SOLHAUS_RATE_WINDOW_MS` | HTTP hardening and upstream timeouts. |

Keys stay on your machine. They are never logged and never returned in responses.

## Packages

| Package | Path | What it is |
| --- | --- | --- |
| [`@solhaus/mcp`](https://www.npmjs.com/package/@solhaus/mcp) | [packages/mcp](./packages/mcp) | The MCP server (stdio + Streamable HTTP) and a typed library. |
| [`@solhaus/cli`](https://www.npmjs.com/package/@solhaus/cli) | [packages/cli](./packages/cli) | The `solhaus` command. |
| [`solhaus-mcp`](https://www.npmjs.com/package/solhaus-mcp) | [packages/solhaus-mcp](./packages/solhaus-mcp) | Alias so `npx solhaus-mcp` works. |

Use it as a library:

```js
import { createSolhausServer, checkTokenRisk } from "@solhaus/mcp";
```

## Develop

Node 20 or newer. Dependencies are pinned and `package-lock.json` is committed, so `npm ci` is reproducible.

```bash
npm ci
npm run lint        # eslint plus brand and secret hygiene
npm run typecheck
npm test            # vitest with an enforced coverage gate
npm run build
npm run smoke       # real stdio initialize + tools/list, plus HTTP /health
npm audit --audit-level=high
```

Or run everything with `npm run check`.

## CI and security

Every push to `main` and every pull request runs lint, typecheck, tests with a coverage gate, build, an MCP stdio and HTTP health smoke test on Node 20 and 22, `npm audit --audit-level=high`, npm registry signature checks, a gitleaks secret scan, and CodeQL. Dependabot opens weekly updates for npm and GitHub Actions. See [SECURITY.md](./SECURITY.md) for the read-only design and how to report a vulnerability.

## License

[MIT](./LICENSE). solhaus is an independent, read-only Solana safety and onboarding MCP server. It has no token and is not affiliated with solhaus.fun or the $solhaus token.
