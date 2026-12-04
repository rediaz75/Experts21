#!/usr/bin/env node
// Build-time step: read the agent team from this repo and generate the data the app needs.
//
//   ../.claude/agents/*.md        agent definitions (frontmatter + system prompt + persona)
//   ../.claude/skills/*/SKILL.md  skills each agent preloads (its `skills:` list)
//   ../knowledge/<agent>/         per-agent knowledge documents (README.md excluded)
//   ../docs/*.md, ../CLAUDE.md    the shared research library and project instructions
//   ../docs/agent-brains.md       group for each agent
//
// Outputs (both git-ignored, regenerated on every build):
//   src/generated/team.json        public roster for the browser (no prompts)
//   server/generated/prompts.mjs   full system prompts, bundled into the Netlify Functions only
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

const here = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(here, "..");
const ROOT = path.resolve(WEB, "..");

const MODEL_IDS = {
  opus: "claude-opus-5-5",
  sonnet: "claude-sonnet-5-5",
  haiku: "claude-haiku-5-5",
  fable: "claude-fable-5-2",
  inherit: "claude-opus-5-5",
};
const COORDINATORS = new Set(["orchestrator", "team-architect"]);
const TEXT_EXT = new Set([".md", ".markdown", ".txt", ".csv", ".json", ".yaml", ".yml", ".html", ".htm"]);

const read = (p) => fs.readFileSync(p, "utf8");
const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

function splitFrontmatter(file) {
  const text = read(file);
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${rel(file)}: missing frontmatter`);
  return { fm: yaml.load(m[1]) || {}, body: m[2].trim() };
}

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(p));
    else out.push(p);
  }
  return out.sort();
}

function persona(body) {
  const get = (label) => {
    const m = body.match(new RegExp(`^- \\*\\*${label}:\\*\\*\\s*(.+)$`, "m"));
    return m ? m[1].trim() : "";
  };
  const nameLine = get("Name");
  return {
    name: (nameLine.match(/^([A-Z][\p{L}'-]+)/u) || [])[1] || "",
    voice: get("Voice"),
    workingStyle: get("Working style"),
  };
}

function groupsFromBrains() {
  const groups = {};
  const file = path.join(ROOT, "docs/agent-brains.md");
  if (!fs.existsSync(file)) return groups;
  for (const line of read(file).split("\n")) {
    const m = line.match(/^\|\s*([^|]+?)\s*\|\s*`([a-z0-9-]+)`\s*\|/);
    if (m) groups[m[2]] = m[1];
  }
  return groups;
}

// ---- skills ----
const skills = {};
for (const file of listFiles(path.join(ROOT, ".claude/skills")).filter((f) => f.endsWith("SKILL.md"))) {
  const { fm, body } = splitFrontmatter(file);
  const name = fm.name || path.basename(path.dirname(file));
  skills[name] = { description: fm.description || "", body };
}

// ---- shared research library (identical for every agent, so it is cached once per model) ----
const libraryFiles = [path.join(ROOT, "CLAUDE.md"), ...listFiles(path.join(ROOT, "docs")).filter((f) => f.endsWith(".md"))]
  .filter((f) => fs.existsSync(f));
const library = [
  "# Project files included for you",
  "These are the project's instructions (CLAUDE.md) and the full research library (docs/), researched Dec 2, 2026.",
  "When your instructions say to read a docs/ file, use the copy below.",
  ...libraryFiles.map((f) => `\n\n===== FILE: ${rel(f)} =====\n\n${read(f).trim()}`),
].join("\n");

const WEB_NOTE = `# How you are running right now
You are answering in the Experts28 web chat app, not inside Claude Code. That changes what you can do:
- You have no file, shell, web-search or web-fetch tools. Do not claim to have read a page or run a command.
- The research library (docs/ and CLAUDE.md) is included above. Your skills and your knowledge folder are included below. Where your instructions tell you to read or glob files, use these copies instead.
- You cannot write, save or edit files (deliverables/, memory, agents or skills). If the user wants a file, give them the full content to save.
- If an answer needs facts newer than the research, say what to verify and where, and label figures as sourced or estimate.
- The user is the consultant. Answer them directly, in your own persona and answer format.`;

const ORCHESTRATOR_NOTE = `# Your tools in this app
Your Agent tool is replaced by the \`consult_experts\` tool. Each call runs every listed expert in parallel and returns their answers.
- Put every expert for one round in a single call. Give each a self-contained brief: the question, constraints, what you need back.
- Follow your protocol: round 1, then at most one reconciliation round, plus the red-team review when your triggers apply. Use at most 3 calls in total.
- Use agent ids exactly as listed in the team-directory skill (for example \`fractional-cfo\`). You cannot consult yourself or team-architect.
- For a simple question one expert may be enough; if no expert is needed, answer directly.
- After the last round, write the final combined answer in your standard format, ending with "Experts consulted" (names and ids).`;

// ---- agents ----
const groups = groupsFromBrains();
const publicAgents = [];
const promptAgents = {};
for (const file of listFiles(path.join(ROOT, ".claude/agents")).filter((f) => f.endsWith(".md"))) {
  const { fm, body } = splitFrontmatter(file);
  const id = fm.name;
  if (!id) throw new Error(`${rel(file)}: missing name`);
  const modelAlias = String(fm.model || "inherit");
  const modelId = modelAlias.startsWith("claude-") ? modelAlias : MODEL_IDS[modelAlias];
  if (!modelId) throw new Error(`${rel(file)}: unknown model '${modelAlias}'`);
  const p = persona(body);

  const skillNames = Array.isArray(fm.skills)
    ? fm.skills
    : String(fm.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
  const skillText = skillNames
    .filter((s) => skills[s])
    .map((s) => `\n\n===== SKILL: ${s} (.claude/skills/${s}/SKILL.md) =====\n\n${skills[s].body}`)
    .join("");

  const knowledgeDir = path.join(ROOT, "knowledge", id);
  const knowledge = listFiles(knowledgeDir).filter((f) => path.basename(f) !== "README.md");
  const knowledgeText = knowledge
    .map((f) =>
      TEXT_EXT.has(path.extname(f).toLowerCase())
        ? `\n\n===== KNOWLEDGE FILE: ${rel(f)} =====\n\n${read(f).trim()}`
        : `\n\n===== KNOWLEDGE FILE: ${rel(f)} =====\n\n(Binary file, not included in the web app. Tell the user to add a text or markdown version.)`,
    )
    .join("");

  const system = [
    WEB_NOTE,
    id === "orchestrator" ? ORCHESTRATOR_NOTE : "",
    `# Your agent definition (.claude/agents/${id}.md)\n\n${body}`,
    skillText ? `# Your preloaded skills${skillText}` : "",
    `# Your knowledge folder (knowledge/${id}/)\n` +
      (knowledge.length ? `These documents override docs/ where they conflict.${knowledgeText}` : "The folder has no documents yet beyond its README."),
  ]
    .filter(Boolean)
    .join("\n\n");

  promptAgents[id] = { modelId, system };
  publicAgents.push({
    id,
    name: p.name || id,
    voice: p.voice,
    workingStyle: p.workingStyle,
    model: modelAlias,
    modelId,
    group: groups[id] || (COORDINATORS.has(id) ? "Coordinators" : "Experts"),
    description: fm.description || "",
    skills: skillNames,
    knowledgeFiles: knowledge.map((f) => path.relative(knowledgeDir, f).split(path.sep).join("/")),
    coordinator: COORDINATORS.has(id),
  });
}

if (!promptAgents.orchestrator) throw new Error("No orchestrator agent found in .claude/agents/");

// Keep the browser order the same as docs/agent-brains.md (grouped), then anything else.
const order = Object.keys(groups);
publicAgents.sort((a, b) => {
  const ia = order.indexOf(a.id), ib = order.indexOf(b.id);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.id.localeCompare(b.id);
});

const write = (p, data) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + "\n");
};
write(path.join(WEB, "src/generated/team.json"), {
  generatedAt: new Date().toISOString(),
  libraryFiles: libraryFiles.map(rel),
  agents: publicAgents,
});
fs.mkdirSync(path.join(WEB, "server/generated"), { recursive: true });
fs.writeFileSync(
  path.join(WEB, "server/generated/prompts.mjs"),
  "// Generated by scripts/build-team.mjs. Do not edit.\nexport default " + JSON.stringify({ library, agents: promptAgents }) + ";\n",
);

const kb = (s) => `${Math.round(Buffer.byteLength(s) / 1024)} KB`;
console.log(`Experts28: ${publicAgents.length} agents, ${Object.keys(skills).length} skills, library ${kb(library)} (${libraryFiles.length} files)`);
for (const a of publicAgents) {
  console.log(`  ${a.id.padEnd(36)} ${a.name.padEnd(9)} ${a.modelId.padEnd(18)} prompt ${kb(promptAgents[a.id].system)}  knowledge files: ${a.knowledgeFiles.length}`);
}
