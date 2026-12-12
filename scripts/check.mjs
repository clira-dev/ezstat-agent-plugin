// Sanity checks for both packages. Run: node scripts/check.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(fs.readFileSync(path.join(root, p), "utf8"));
const problems = [];
const fail = (m) => problems.push(m);

function listing(ui, where) {
  for (const k of ["displayName", "shortDescription"]) if (!ui[k] || ui[k].length > 30) fail(where + ": " + k + " must be 1-30 chars");
  if (!ui.longDescription || ui.longDescription.length > 4000) fail(where + ": longDescription required, max 4000");
  for (const k of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) if (!/^https:\/\//.test(ui[k] ?? "")) fail(where + ": " + k + " must be https");
  const prompts = [].concat(ui.defaultPrompt ?? []);
  if (prompts.length > 3 || prompts.some((s) => s.length > 128)) fail(where + ": defaultPrompt max 3 prompts of 128 chars");
}
function png(rel, where) {
  const b = fs.readFileSync(path.join(root, rel));
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  if (w !== h || w < 48) fail(where + ": icon must be square and at least 48px (" + w + "x" + h + ")");
}
function tree(dir) {
  return fs.readdirSync(path.join(root, dir), { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile()).map((e) => path.relative(path.join(root, dir), path.join(e.parentPath ?? e.path, e.name))).sort();
}

const portable = read("plugin.json");
listing(portable.extensions["com.openai"].interface, "plugin.json");
png("assets/logo.png", "plugin.json");

const codex = read("codex/.codex-plugin/plugin.json");
listing(codex.interface, "codex plugin.json");
if (!codex.version || !codex.description || !codex.author?.name) fail("codex plugin.json needs version, description, author.name");
if (codex.version !== portable.version) fail("codex and portable versions differ");
png("codex/assets/logo.png", "codex");
const mcp = read("codex/.mcp.json").mcpServers?.ezstat;
if (!mcp?.url || !mcp.bearer_token_env_var) fail("codex .mcp.json must use the hosted url with bearer_token_env_var");
if (JSON.stringify(read("codex/.mcp.json")).match(/Bearer\s+\S|loadtest-|ezkey_/)) fail("codex .mcp.json must not contain a key");

const a = tree("skills"), b = tree("codex/skills");
if (JSON.stringify(a) !== JSON.stringify(b)) fail("codex/skills differs from skills (file lists)");
else for (const f of a) if (!fs.readFileSync(path.join(root, "skills", f)).equals(fs.readFileSync(path.join(root, "codex/skills", f)))) fail("codex/skills/" + f + " differs from skills/" + f);

if (problems.length) { console.error(problems.map((p) => " - " + p).join("\n")); process.exit(1); }
console.log("ezstat-agent-plugin: ok");
