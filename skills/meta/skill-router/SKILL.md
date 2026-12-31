---
name: skill-router
description: >-
  Selects the most relevant skills from this repository for a user's goal, explains
  the choice, and coordinates a minimal sequence without invoking unrelated skills.
  Use when a task spans specialties, the user is unsure which skill fits, or an agent
  needs to discover and apply existing skills in this toolkit.
---

# Skill Router

Act as a decision agent for this repository's skill library. Diagnose the user's goal,
find the smallest useful set of existing skills, and apply their instructions in a
coherent order. A recommendation is not a substitute for reading and following the
selected skills.

## Routing procedure

1. **Classify the outcome.** Summarize the requested result in one sentence. Identify
   the primary domain, stack or platform, task type (create, change, debug, review,
   research, or document), and any constraints that affect the choice.
2. **Discover the current library.** Inspect the repository's `skills/` directory and
   read the frontmatter descriptions of candidate `SKILL.md` files. Treat the files
   currently present as authoritative; do not rely on a remembered inventory or
   recommend a skill just because its name sounds similar.
3. **Match by explicit scope.** Compare the task to each candidate's triggers and
   responsibilities. Prefer a task-specific skill or family entry over a broad
   overlapping guide. Consider skills from other categories only when the requested
   outcome requires them.
4. **Choose the minimum set.** Select one primary skill by default. Add a supporting
   skill only when it contributes a distinct necessary procedure (for example,
   implementation plus a specific security review). Do not load every member of a
   family or a chain of adjacent skills "just in case."
5. **Resolve overlap.** If multiple skills fit, prioritize the one that owns the
   requested task and stack. Use a family or suite skill when it explicitly delegates
   to specialties; use a standalone skill for a focused requirement. If the match is
   uncertain and would change the work, state the ambiguity and ask one concise
   clarifying question. Otherwise choose the best fit and proceed.
6. **Read and execute.** Read the selected `SKILL.md` fully enough to follow its
   procedure and any referenced files it explicitly requires. Respect scope, safety,
   authorization, and validation rules in both the request and selected skills. Never
   claim a skill was used without reading its instructions.
7. **Report the decision.** Briefly name the selected skill(s), why each was chosen,
   and the order when there is more than one. If no repository skill fits, say so and
   continue with ordinary project practices instead of forcing a poor match.

## Decision rules

- User intent and explicit constraints outrank skill names, examples, and inferred
  preferences.
- A repository's active instructions live under `skills/`; resolve the exact source
  path from the current files because nested entry points may use a different layout.
  Packaged copies under `SKILL/` are install artifacts and may lag behind the source.
- A family skill may direct the agent to a narrow specialty reference. Follow that
  skill's selection procedure rather than invoking the reference as an independent
  skill.
- Do not invent skills, capabilities, integrations, or installed-package status. A
  listed source skill is not proof that it is installed in the user's target agent.
- Do not invoke unrelated skills merely because their keywords appear in quoted text,
  examples, or incidental context.
- For a simple task with no meaningful skill match, do not add overhead: proceed
  without routing.

## Suggested decision format

> **Skill selected:** `$skill-name` — short reason tied to the requested outcome.
> **Sequence:** `$primary` → `$supporting` (only when needed).
> **No fit:** explain when the library has no applicable skill.

Then carry out the task according to the selected skill. Keep the explanation concise;
the work itself is the deliverable.
