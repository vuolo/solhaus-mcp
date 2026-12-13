#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);

if (args.includes("--help") || args.includes("-h")) {
  process.stdout.write(`solhaus-mcp: alias for @solhaus/mcp. https://solhaus.dev

Usage:
  solhaus-mcp            Start the MCP server over stdio (default)
  solhaus-mcp http       Start the Streamable HTTP server (/mcp and /health)
  solhaus-mcp --help     Show this help
  solhaus-mcp --version  Show the @solhaus/mcp version
`);
} else if (args.includes("--version") || args.includes("-v")) {
  const pkg = JSON.parse(readFileSync(require.resolve("@solhaus/mcp/package.json"), "utf8"));
  process.stdout.write(pkg.version + "\n");
} else {
  await import("@solhaus/mcp/cli");
}
