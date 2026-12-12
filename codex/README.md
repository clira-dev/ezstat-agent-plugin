# EzStat for Codex

Codex-format build of the EzStat plugin. It uses the hosted MCP endpoint (https://mcp.ezstat.dev), so
there is nothing to install or run locally, and Codex sends your key from the environment:

~~~bash
export EZSTAT_API_KEY=...        # create one at https://ezstat.dev
mkdir -p ~/.codex/plugins && cp -R codex ~/.codex/plugins/ezstat     # from this repo's root
# then add ~/.codex/plugins/ezstat to a marketplace; see ../marketplace.example.json
codex plugin marketplace add <folder containing .agents/plugins/marketplace.json>
codex plugin add ezstat@ezstat-local
~~~

Why a separate folder: the portable package in the repo root cannot pass a key through in Codex.
Checked against codex-cli 0.160.0: the portable `mcp.json` runs the local `npx` server with only
PLUGIN_ROOT and PLUGIN_DATA in its environment, `${EZSTAT_API_KEY}` in `env` or `headers` is not
expanded, and unknown fields drop the server. The Codex format's `.mcp.json` supports
`bearer_token_env_var`, which is what this folder uses. Codex only reads one format per plugin, so the
two packages live side by side. `scripts/check.mjs` keeps the skill copies identical.
