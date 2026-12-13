# Changelog

## 0.1.1 (unreleased)

- New public home: https://github.com/vuolo/solhaus-mcp. Package metadata points here.
- `@solhaus/mcp` adds `"mcpName": "dev.solhaus/mcp"` for the Official MCP Registry.
- Lowercase solhaus in server `instructions`, package `author`, and citation titles.
- Upstream user agent now reports the real package version.
- zod 4.6.7 (fixes GHSA-mrhx-c7xc-m3w5, high). All dependencies pinned to exact versions.
- New server tests for typed error handling and graceful upstream failure, with an enforced coverage gate.

## 0.1.0 (2026-12-13)

- First release of `@solhaus/mcp`, `@solhaus/cli`, and `solhaus-mcp` on npm.
