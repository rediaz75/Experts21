---
name: ask-experts
description: "Ask the expert team a question: runs the orchestrator, which picks the right experts, has them collaborate, and returns one combined answer. Use for any business, technical, financial, legal, or marketing question about launching the Miami web design and AI automation agency that benefits from more than one expert."
argument-hint: "[question]"
context: fork
agent: orchestrator
background: false
---
You are running as the **orchestrator** for the Miami web + AI agency expert team.

## The question
$ARGUMENTS

## Do this
1. If the question above is empty, reply with a one-line usage note: `/ask-experts <your question>`.
2. Otherwise follow your orchestration protocol: break the question down, pick the fewest experts that
   cover it (using the team-directory routing guide and the compliance and red-team triggers), brief them
   with self-contained prompts, run independent experts in parallel, run a reconciliation round if
   answers conflict, then return **one combined answer** in your standard format.
3. Ground everything in `docs/` and keep every "verify with attorney/CPA/broker" flag.
