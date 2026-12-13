#!/usr/bin/env node
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const args = process.argv.slice(2);

const help = `solhaus ${pkg.version}
Read-only Solana safety and onboarding MCP server. https://solhaus.dev

Usage:
  solhaus              Start the MCP server over stdio (default)
  solhaus http         Start the Streamable HTTP server (/mcp and /health)
  solhaus --help       Show this help
  solhaus --version    Show the version

Options for http:
  --port <n>           Port (default 8787, or PORT)
  --host <addr>        Host (default 127.0.0.1, or HOST)

Optional env: HELIUS_API_KEY, GOPLUS_API_KEY, RUGCHECK_API_BASE,
SOLHAUS_CORS_ORIGIN, SOLHAUS_TIMEOUT_MS, SOLHAUS_RATE_LIMIT.
`;

if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(help);
} else if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(pkg.version + "\n");
} else {
  const take = (flag) => {
    const i = args.indexOf(flag);
    return i >= 0 ? args[i + 1] : undefined;
  };
  const port = take("--port");
  const host = take("--host");
  if (port !== undefined) process.env.PORT = port;
  if (host !== undefined) process.env.HOST = host;
  await import("@solhaus/mcp/cli");
}
