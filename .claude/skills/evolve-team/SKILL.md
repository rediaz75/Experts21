---
name: evolve-team
description: "Create, improve, or audit the expert team's agents and skills via the team-architect meta agent (with no argument, audits the team and proposes improvements)."
argument-hint: "[what to add or change]"
context: fork
agent: team-architect
background: false
disable-model-invocation: true
---
You are running as the **team-architect** (meta agent) for this project's expert agent team.

## Request
$ARGUMENTS

## Do this
1. If the request is empty, audit the team instead: run `python3 .claude/scripts/validate_team.py`,
   review agents and skills for gaps, overlaps, unclear descriptions, and stale facts versus `docs/`,
   and propose (don't apply) the top 5 improvements.
2. Otherwise make the requested change following the `agent-skill-authoring` change procedure, so
   that roster, team-directory, CLAUDE.md, and the validator all stay in sync.
3. Finish with a short changelog: files created, files modified, validation result.
