#!/usr/bin/env python3
"""Validate the expert agent team: .claude/agents/*.md and .claude/skills/*/SKILL.md.

Checks (based on the Claude Code subagent and skill docs):
  - frontmatter starts on line 1 and parses (simple YAML subset used in this project)
  - agents: name + description present, name unique, valid characters, known fields only
  - agents: every preloaded skill exists, <= 32 skills, none has disable-model-invocation
  - skills: description present, description <= 1,536 chars, no '<' or '>', SKILL.md < 500 lines
  - skills with context: fork point at an existing agent
  - team size between 10 and 50 agents
  - every expert preloads research-library; only coordinators have the Agent tool
  - every agent: valid model, a ## Persona with a unique first name, reads knowledge/<name>/,
    has knowledge/<name>/README.md, and appears in docs/agent-brains.md
  - roster consistency: every expert in docs/expert-roster.md matrix has an agent file
Exit code 1 on any error. Run from the repo root:  python3 .claude/scripts/validate_team.py
"""
import os, re, sys, glob

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
AGENT_FIELDS = {"name", "description", "tools", "disallowedTools", "model", "permissionMode", "maxTurns",
                "autoCompactWindow", "skills", "mcpServers", "hooks", "memory", "background", "omitClaudeMd",
                "effort", "isolation", "color", "initialPrompt", "experimental"}
SKILL_FIELDS = {"name", "description", "when_to_use", "argument-hint", "arguments", "disable-model-invocation",
                "user-invocable", "allowed-tools", "disallowed-tools", "model", "effort", "context", "agent",
                "background", "hooks", "paths", "shell", "metadata", "license", "compatibility"}
COORDINATORS = {"orchestrator"}

errors, warnings = [], []

def parse_frontmatter(path):
    text = open(path, encoding="utf-8").read()
    lines = text.split("\n")
    if not lines or lines[0].strip() != "---":
        errors.append(f"{path}: frontmatter must start with '---' on line 1"); return None, text
    try:
        end = lines[1:].index("---") + 1
    except ValueError:
        errors.append(f"{path}: no closing '---'"); return None, text
    fm, key = {}, None
    for ln in lines[1:end]:
        if not ln.strip():
            continue
        m = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", ln)
        if m:
            key, val = m.group(1), m.group(2).strip()
            if val.startswith('"') and val.endswith('"'):
                val = val[1:-1].replace('\\"', '"').replace("\\\\", "\\")
            fm[key] = val if val != "" else []
        elif re.match(r"^\s+-\s+", ln) and key is not None and isinstance(fm.get(key), list):
            fm[key].append(re.sub(r"^\s+-\s+", "", ln).strip())
        elif ln.startswith((" ", "\t")) and key is not None:
            continue  # nested map (e.g. hooks/experimental) - not validated deeply
        else:
            errors.append(f"{path}: cannot parse frontmatter line: {ln!r}")
    return fm, "\n".join(lines[end + 1:])

# ---- skills ----
skills = {}
for p in sorted(glob.glob(os.path.join(ROOT, ".claude/skills/*/SKILL.md"))):
    d = os.path.basename(os.path.dirname(p))
    fm, body = parse_frontmatter(p)
    if fm is None: continue
    name = fm.get("name", d)
    if name != d: warnings.append(f"{p}: name '{name}' differs from directory '{d}'")
    if not re.match(r"^[a-z0-9][a-z0-9-]*$", d): errors.append(f"{p}: directory name should be lowercase-hyphen")
    desc = fm.get("description", "")
    if not desc: errors.append(f"{p}: missing description")
    total = len(desc) + len(fm.get("when_to_use", "") or "")
    if total > 1536: errors.append(f"{p}: description+when_to_use is {total} chars (> 1,536)")
    if "<" in desc or ">" in desc: errors.append(f"{p}: description contains < or >")
    for k in fm:
        if k not in SKILL_FIELDS: errors.append(f"{p}: unknown skill field '{k}'")
    n = len(open(p, encoding="utf-8").read().splitlines())
    if n >= 500: errors.append(f"{p}: {n} lines (keep SKILL.md under 500)")
    skills[name] = fm

# ---- agents ----
agents, names, persona_names = {}, set(), set()
for p in sorted(glob.glob(os.path.join(ROOT, ".claude/agents/*.md"))):
    fm, body = parse_frontmatter(p)
    if fm is None: continue
    name, desc = fm.get("name"), fm.get("description")
    if not name: errors.append(f"{p}: missing name"); continue
    if not desc: errors.append(f"{p}: missing description")
    if ":" in name or name.startswith("-") or len(name) > 256: errors.append(f"{p}: invalid name '{name}'")
    if name in names: errors.append(f"{p}: duplicate agent name '{name}'")
    names.add(name)
    for k in fm:
        if k not in AGENT_FIELDS: errors.append(f"{p}: unknown agent field '{k}' (camelCase must match docs)")
    sk = fm.get("skills", []) or []
    if isinstance(sk, str): sk = [s.strip() for s in sk.split(",") if s.strip()]
    if len(set(sk)) > 32: errors.append(f"{p}: {len(set(sk))} preloaded skills (max 32)")
    for s in sk:
        if s not in skills: errors.append(f"{p}: preloads missing skill '{s}'")
        elif str(skills[s].get("disable-model-invocation", "")).lower() == "true":
            errors.append(f"{p}: cannot preload '{s}' (disable-model-invocation: true)")
    tools = [t.strip() for t in str(fm.get("tools", "")).split(",") if t.strip()]
    if "Agent" in tools and name not in COORDINATORS:
        warnings.append(f"{p}: non-coordinator has the Agent tool")
    if name not in COORDINATORS | {"team-architect"} and "research-library" not in sk:
        errors.append(f"{p}: expert should preload research-library")
    if not body.strip(): errors.append(f"{p}: empty system prompt body")
    if fm.get("model") not in {"opus", "sonnet", "haiku", "fable", "inherit"} and not str(fm.get("model", "")).startswith("claude-"):
        errors.append(f"{p}: missing or invalid model (use opus/sonnet/haiku; see docs/agent-brains.md)")
    pm = re.search(r"^- \*\*Name:\*\* ([A-Z][\w'-]+)", body, re.M)
    if "## Persona" not in body or not pm: errors.append(f"{p}: missing ## Persona section with a Name")
    else:
        if pm.group(1) in persona_names: errors.append(f"{p}: persona name '{pm.group(1)}' already used")
        persona_names.add(pm.group(1))
    if f"knowledge/{name}/" not in body: errors.append(f"{p}: does not reference knowledge/{name}/")
    if not os.path.exists(os.path.join(ROOT, "knowledge", name, "README.md")):
        errors.append(f"{p}: missing knowledge/{name}/README.md")
    brains = os.path.join(ROOT, "docs/agent-brains.md")
    if os.path.exists(brains) and f"`{name}`" not in open(brains, encoding="utf-8").read():
        errors.append(f"{p}: agent missing from docs/agent-brains.md")
    agents[name] = fm

for s, fm in skills.items():
    if fm.get("context") == "fork":
        ag = fm.get("agent")
        if ag and ag not in agents: errors.append(f"skill {s}: context fork agent '{ag}' not found")

if not 10 <= len(agents) <= 50:
    errors.append(f"team has {len(agents)} agents (target 10-50)")

desc_chars = sum(len(a.get("description", "")) for a in agents.values())
if desc_chars > 40000: warnings.append(f"combined agent descriptions ~{desc_chars} chars; approaching 15k-token limit")

# ---- roster consistency ----
roster = os.path.join(ROOT, "docs/expert-roster.md")
if os.path.exists(roster):
    txt = open(roster, encoding="utf-8").read()
    m = re.search(r"## Implementation map.*?\n(.*?)(\n## |\Z)", txt, re.S)
    if m:
        for agent_name in re.findall(r"`\.claude/agents/([a-z0-9-]+)\.md`", m.group(1)):
            if agent_name not in agents: errors.append(f"roster references missing agent '{agent_name}'")
        for skill_name in re.findall(r"`\.claude/skills/([a-z0-9-]+)/`", m.group(1)):
            if skill_name not in skills: errors.append(f"roster references missing skill '{skill_name}'")
    else:
        warnings.append("docs/expert-roster.md has no '## Implementation map' section")

print(f"Agents: {len(agents)}  Skills: {len(skills)}")
for w in warnings: print("WARN ", w)
for e in errors: print("ERROR", e)
print("OK" if not errors else f"{len(errors)} error(s)")
sys.exit(1 if errors else 0)
