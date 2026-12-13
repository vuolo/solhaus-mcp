# @solhaus/cli

The `solhaus` command. Starts the read-only Solana safety and onboarding MCP server from [@solhaus/mcp](https://www.npmjs.com/package/@solhaus/mcp).

Site and docs: https://solhaus.dev

```bash
npx -y @solhaus/cli            # stdio MCP server (default)
npx -y @solhaus/cli http       # Streamable HTTP on 127.0.0.1:8787 (/mcp, /health)
npx -y @solhaus/cli http --port 9000 --host 0.0.0.0
npx -y @solhaus/cli --help
npx -y @solhaus/cli --version
```

MCP client config:

```json
{
  "mcpServers": {
    "solhaus": { "command": "npx", "args": ["-y", "@solhaus/cli"] }
  }
}
```

It never touches a wallet. Every check is read-only and cited. This package also re-exports everything from `@solhaus/mcp`.

Source: https://github.com/vuolo/solhaus-mcp

> solhaus is an independent, read-only Solana safety and onboarding MCP server. It has no token and is not affiliated with solhaus.fun or the $solhaus token.

## License

MIT
