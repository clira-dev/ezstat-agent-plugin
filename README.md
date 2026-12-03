# EzStat Agent Plugin

[EzStat](https://ezstat.dev/?ref=agent-plugin) is a simple metrics API. One HTTPS POST records a count or a
value, stats create themselves, and charts render automatically. Setup takes minutes.
Existing StatHat code works by changing the base URL, and StatsD-style counters and
values work over plain HTTP.

This package lets your AI agent record and read metrics and manage alerts.

## What's inside

- **Skill `ezstat-metrics`:** teaches the agent when and how to record counters and
  values, read stats, set alerts, and instrument code safely (curl or MCP).
- **EzStat MCP server** (works on every plan, within plan limits) with seven tools:


| Tool | What it does |
| --- | --- |
| `track_metric` | Record a counter increment or a value |
| `list_stats` | List the account's stats and their type |
| `read_stat` | Latest value, recent series and a summary for one stat |
| `ask_ezstat` | Ask a plain-English question; the answer comes from your real data |
| `create_alert` | Webhook alert: above, below, % change, heartbeat, missing data, sustained |
| `list_alerts` | List alerts |
| `delete_alert` | Delete an alert |

## Install

This folder follows the open [Agent Plugins](https://agent-plugins.org) standard, so the
same package loads in Codex and the ChatGPT desktop app, Cursor, Kiro (as a power) and
other hosts that support the standard.

- **Codex / ChatGPT desktop:** copy the folder to `~/.codex/plugins/ezstat` and add an
  entry to `~/.agents/plugins/marketplace.json` (see `marketplace.example.json`).
- **Cursor:** copy to `~/.cursor/plugins/local/ezstat` and reload.
- **Kiro:** install the power from this repository's GitHub URL.

The bundled MCP server runs locally through `npx -y ezstat-mcp-server` (Node.js 18+) and
reads `EZSTAT_API_KEY` from your environment, so export it before starting the agent.
The standard keeps secrets out of plugin files, which is why the key isn't in `mcp.json`.
Hosts that let you add headers can use the hosted endpoint `https://mcp.ezstat.dev`
with `Authorization: Bearer <key>` instead.

You need an EzStat API key: create one at https://ezstat.dev/?ref=agent-plugin (the Free plan needs no card). MCP works on every plan, within plan limits.
Keep the key out of git; every option below reads it from your settings or environment.

## Plans

Free $0 (no card, 10 stats, 300,000 datapoints/month, 30-day retention). Indie $19, Pro $49, Scale $99 per month (USD). Threshold alerts by webhook or Slack from Indie up; Smart Alerts on Pro. MCP works on every plan, within plan limits. Email alerts are coming soon. See https://ezstat.dev/pricing?ref=agent-plugin.


## Links

- Docs: https://ezstat.dev/docs?ref=agent-plugin
- MCP server: https://ezstat.dev/mcp?ref=agent-plugin · source https://github.com/clira-dev/ezstat-mcp-server (MIT)
- Agent-readable summary: https://ezstat.dev/llms.txt?ref=agent-plugin

## License

MIT
