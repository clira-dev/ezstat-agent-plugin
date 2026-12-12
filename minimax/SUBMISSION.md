# MiniMax Code plugin submission: EzStat (prepared 12 Dec 2026, NOT submitted)

## Route A (primary): official MiniMax Code Plugin Marketplace, Feishu form

Submission form: https://vrfi1sk8a0.feishu.cn/share/base/form/shrcnbnpeor3z72fUkeHzrOE7vb
Status form: https://vrfi1sk8a0.feishu.cn/share/base/form/shrcncjiq3QJqP0IYEFOytcEqrh
Guide: https://code.minimax.io/docs/code/agents/plugin-submission

The form is a Feishu Base form. Status checks need the same Feishu account that submitted,
plus the submission_id and the contact email. One region per submission, so submit US first;
CN needs a second submission.

| Field (as shown) | Required | Value to enter |
| --- | --- | --- |
| 操作类型 / Operation type | yes | 新插件 / New Plugin |
| 目标区域 / Target region | yes | US |
| 启用端 / Delivery target | yes | 桌面端 / Desktop + 云端 / Cloud (both) |
| 联系邮箱（提交者） / Contact email | yes | a EzStat contact address, e.g. the support address already public in our plugin manifests |
| 组织/团队 / Organization or team | yes | EzStat |
| Plugin 名 / Plugin name | yes | ezstat |
| 来源类型 / Source type | yes | GitHub |
| GitHub 仓库地址 / GitHub repository URL | if GitHub | https://github.com/clira-dev/ezstat-agent-plugin |
| GitHub Ref / GitHub ref | optional | feat/minimax-code-plugin-20261212 (or the commit SHA once merged to main) |
| GitHub 子目录 / GitHub subdirectory | optional | minimax/marketplace/ezstat |
| ZIP 附件 / ZIP file | if ZIP | alternative: /workspace/minimax-code-plugin/ezstat-minimax-1.0.0.zip (root holds .minimax-plugin/plugin.json) |
| 维护权证明 / Maintenance authorization evidence | updates only | leave blank (new plugin) |

Note: the GitHub source needs the branch (or a merge to main) to be public. It is pushed.

Package manifest (.minimax-plugin/plugin.json): name ezstat, version 1.0.0, category Code,
MCP ezstat.mcp.json (stdio: npx -y ezstat-mcp-server@0.8.1), skill skills/ezstat-metrics/SKILL.md,
icon.png 512x512, 3 example queries.

Review risk: every EzStat tool call needs the user's own EzStat API key (read from the
EZSTAT_API_KEY environment variable by the local server; no key is in the package). MiniMax's
guide says capabilities that need a user account or user authorization should use App/Connector
integration, and to contact MiniMax when unsure. A reviewer may accept the env-var approach
(same as other local MCP servers) or ask for Connector integration.

## Route B (secondary): community registry pull request

Repo: https://github.com/MiniMax-AI/MiniMax-Code-Plugins (community registry, PR-based).
Prepared folder: minimax/community/plugins/clira-dev/ezstat (copy to plugins/clira-dev/ezstat in a fork).
Validator: npm run validate reports "OK plugin clira-dev/ezstat".
This registry is separate from the in-app Marketplace catalog; acceptance means "available as
community software".

PR title: Add clira-dev/ezstat plugin: metrics, charts and alerts with EzStat

PR body:

> Adds plugins/clira-dev/ezstat.
>
> Problem: coding agents can add instrumentation but cannot easily see whether the numbers
> that code produces look right. EzStat records counters and values with one HTTPS POST and
> charts them automatically; this plugin lets MiniMax Code record, read, query and alert on
> those metrics.
>
> Example prompt: "Use EzStat to record 3 signups, then show me how signups changed over the last 7 days."
> Expected result: track_metric records the signups counter, read_stat returns the latest value,
> recent series and a summary, and the chart appears in the EzStat dashboard.
>
> Contents: MCP server ezstat (stdio, npx -y ezstat-mcp-server@0.8.1, MIT) and skill ezstat-metrics.
>
> Dependencies: Node.js 18+ with npx; an EzStat account and API key (free plan, no card) in
> EZSTAT_API_KEY. Platforms: any with Node.js 18+.
>
> Network and data: registry.npmjs.org on first npx start; https://api.ezstat.dev for metric
> writes, reads and alert settings, authenticated with the user's key. No telemetry, no
> credentials in the package.
>
> Tests: npm run validate passes for clira-dev/ezstat. The stdio server from the packaged
> mcp.json answers initialize and lists all 7 tools. License MIT.
