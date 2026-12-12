# EzStat plugin for MiniMax Code

[EzStat](https://ezstat.dev/?ref=minimax-plugin) is a simple metrics API. One HTTPS POST records a count or a
value, stats create themselves, and charts render automatically. Setup takes minutes.
Existing StatHat code works by changing the base URL, and StatsD-style counters and
values work over plain HTTP.

This plugin lets MiniMax Code record and read your app metrics and manage alerts.

## The problem it solves

Coding agents can add instrumentation, but they usually cannot see whether the numbers
that code produces look right afterwards. With EzStat the agent records counters and
values, reads them back, answers questions such as "what spiked yesterday?", and sets
threshold alerts, all from the conversation.

## What's inside

- **MCP server `ezstat`:** the published npm package `ezstat-mcp-server@0.8.1` (MIT),
  started locally with `npx -y ezstat-mcp-server@0.8.1`. Seven tools:

| Tool | What it does |
| --- | --- |
| `track_metric` | Record a counter increment or a value |
| `list_stats` | List the account's stats and their type |
| `read_stat` | Latest value, recent series and a summary for one stat |
| `ask_ezstat` | Ask a plain-English question; the answer comes from your real data |
| `create_alert` | Webhook alert: above, below, % change, heartbeat, missing data, sustained |
| `list_alerts` | List alerts |
| `delete_alert` | Delete an alert |

- **Skill `ezstat-metrics`:** teaches the agent when and how to record counters and
  values, read stats, set alerts, and instrument code safely (MCP tools, or curl examples).

## Try it

Example prompt:

> Use EzStat to record 3 signups, then show me how signups changed over the last 7 days.

Expected result: the agent calls `track_metric` for the `signups` counter, then
`read_stat` with `name: "signups"`, and reports the latest value, the recent series
and a summary (count, min, max, average, sum). The chart also appears in the EzStat
dashboard.

## Requirements

| Component | Required | Notes |
| --- | --- | --- |
| Node.js 18+ with `npx` | yes | starts the local MCP server; the first start downloads it from the npm registry |
| EzStat account and API key | yes | free plan, no card, at https://ezstat.dev/?ref=minimax-plugin |
| `EZSTAT_API_KEY` environment variable | yes | the local server reads the key from it; without it the tools list but every call returns "EZSTAT_API_KEY is not set" |
| curl | no | only for the skill's HTTP fallback examples |
| Network access | yes | registry.npmjs.org (install), api.ezstat.dev (metrics) |

Set the key before starting MiniMax Code, for example `export EZSTAT_API_KEY=...` in
your shell profile, or add it to the `ezstat` MCP server's environment in MiniMax
Code's MCP settings. The key is never stored in this plugin.

## Network and data behavior

- `registry.npmjs.org`: `npx` downloads `ezstat-mcp-server@0.8.1` on first start.
- `https://api.ezstat.dev`: the MCP server sends your metric names, values, timestamps,
  stat reads and alert settings, authenticated with your EzStat API key over HTTPS.
- The skill's curl examples also go to `https://api.ezstat.dev`.
- No telemetry, no other destinations. No credentials are included in this package.

## Plans

Free $0 (no card, 10 stats, 300,000 datapoints/month, 30-day retention). Indie $19, Pro $49, Scale $99 per month (USD). Threshold alerts by webhook or Slack from Indie up; Smart Alerts on Pro. MCP works on every plan, within plan limits. See https://ezstat.dev/pricing?ref=minimax-plugin.

## Links

- Docs: https://ezstat.dev/docs?ref=minimax-plugin
- MCP server: https://ezstat.dev/mcp?ref=minimax-plugin · source https://github.com/clira-dev/ezstat-mcp-server (MIT)
- Agent-readable summary: https://ezstat.dev/llms.txt?ref=minimax-plugin

## License

MIT
