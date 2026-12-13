# Universal Coding Memory (UCM)

> Portable project memory for AI coding agents across tools, sessions, and teams.

> **Use UCM when:** starting work in a repo, switching agents/IDEs, resuming after a break, planning significant changes, fixing bugs with lasting impact, or ending a session.

> **UCM is a workflow, not a source of truth.** Code, config, tests, and runtime behavior remain authoritative.

---

## First-Run Install Wizard

UCM is a system: this core file plus optional **skills** (folders with `SKILL.md`). This section installs them once. **Skip if your entry file already has a UCM pointer block.**

If no UCM pointer exists and this file is read for the first time, run the wizard:

1. **Declare the setup.** Tell the user you will (a) place chosen skill folders in `skills/<name>/` next to this file (user fetches; agent never downloads), and (b) append a UCM pointer block at the end of the project's entry file. Get approval. Never modify silently.

2. **Ask which skills to install:**
   - **All (recommended):** ucm-core + ucm-user-friendly
   - **ucm-core only:** Core workflow (session start/end, memory sync)
   - **ucm-user-friendly only:** User-friendly language for web/UI output
   - **Core only:** Use this file alone as the workflow

   If user declines, stop. Use this file alone.

3. **Get skills in place; user fetches, never agent.** Skills ship as folders in the release (`skills/<name>/SKILL.md`). If missing, tell user which are missing and they come with the matching release.

4. **Append pointer block at END of entry file** (CLAUDE.md, AGENTS.md, GEMINI.md, QWEN.md, etc.). Create if missing. Never modify existing content:

   ```md
   <!-- ucm:start -->
   ## Universal Coding Memory (UCM)
   For portable project memory across AI coding sessions:
   - Core: `skills/ucm-core/SKILL.md`
   - User-Friendly Output: `skills/ucm-user-friendly/SKILL.md`
   Before starting a coding session, follow the core's "Session Start" section: recover context from `.ucm/`, verify against source, then proceed.
   To update UCM later: run `npx ucm-ai --update` or download `UCM.md` again.
   <!-- ucm:end -->
   ```

5. **Proceed with the work** using UCM workflow.

---

## When to Activate UCM

- Beginning work in an existing repository
- Switching model, IDE, harness, or agent
- Resuming work after a break
- Planning a substantial implementation
- Changing architecture, dependencies, APIs, data models, or conventions
- Resolving a bug whose cause or workaround may matter later
- Finishing a coding session or handing work to another agent

---

## Mandatory Rules

1. Never invent project facts, completed tasks, test results, or decisions.
2. Inspect the actual repository before relying on memory.
3. Treat memory as potentially stale. Verify against source code, config, tests, Git.
4. No secrets, credentials, API keys, tokens, private keys, personal/confidential data in memory.
5. Do not overwrite existing memory during initialization without explicit approval.
6. Do not silently reverse an accepted decision. Propose a superseding decision with rationale.
7. Keep updates concise and task-relevant. No entire source files or large logs in memory.
8. Do not mark work complete until implementation is present and verified. Label unrun tests.
9. No destructive commands, migrations, deployments merely to update memory.
10. If no `.ucm/` directory, offer/perform initialization only when appropriate; preserve existing files.

---

## Lifecycle

### A. Session Start — Recover Context

1. Identify repo root, inspect top-level structure.
2. Read `.ucm/index.json` if present.
3. Read `.ucm/project.json`, `.ucm/progress.json`, `.ucm/sessions/latest.md`.
4. Load only relevant architecture, decisions, tasks, issues, lessons.
5. Inspect relevant source files, tests, package manifests, Git status.
6. Compare memory claims with actual repo. Note contradictions, prefer verified state.
7. Summarize: project state, architecture/constraints, accepted decisions, current task, risks, verification needed.
8. Ask one focused clarification only if a missing fact blocks safe progress. Otherwise proceed.

### B. Plan

1. Restate outcome in implementation terms.
2. Identify impacted modules, files, APIs, data models, tests.
3. Check existing patterns before new dependencies/abstractions.
4. Preserve accepted architecture unless change necessary.
5. Define acceptance criteria and verification plan.
6. For significant work, record/update `.ucm/tasks.json`.

### C. Implement

1. Smallest coherent change satisfying the request.
2. Follow existing code style, architecture, conventions.
3. Avoid unrelated refactors.
4. Update tests and docs when behavior changes.
5. Record discoveries only when durable and useful to future sessions.

### D. Verify

1. Run most relevant tests, linters, type checks, build commands.
2. Report exact commands and outcomes.
3. If verification cannot run, state why and mark as not run.
4. Inspect diff for accidental changes, secrets, generated files, unrelated modifications.

### E. Memory Synchronization

Update only files affected by verified changes:

| File | Content |
|------|---------|
| `project.json` | Stable project identity, stack, purpose, status |
| `architecture.md` | Architecture and module relationships |
| `decisions.json` | Accepted, proposed, superseded decisions |
| `progress.json` | Current phase and verified progress |
| `tasks.json` | Task status, next steps, blockers, acceptance criteria |
| `known-issues.json` | Reproducible issues, impact, workaround, status |
| `lessons.md` | Durable lessons preventing repeated mistakes |
| `sessions/latest.md` | Concise handoff checkpoint |
| `index.json` | Memory inventory and last update metadata |

Keep memory minimal and accurate. Do not update mechanically.

### F. Session End — Checkpoint

Create handoff with:
- Objective worked on
- Files changed
- Implementation summary
- Tests/commands run and results
- Decisions made or proposed
- Incomplete work and blockers
- Exact next recommended action

Next agent must continue from checkpoint without assuming unverified work is complete.

---

## Memory Priority (verification order)

1. Current runtime behavior and verified tests
2. Current source code and configuration
3. Current Git diff and commit history
4. Current project documentation
5. `.ucm/` memory
6. Conversation recollection or assumptions

---

## Cross-Agent Handoff

1. Ensure `.ucm/` is committed/transferred with the repository.
2. Install/enable UCM in the destination agent.
3. Ask destination agent to run Session Start workflow.
4. Verify checkpoint against current checkout before continuing.
5. Do not assume previous agent's local env, terminal state, credentials, uncommitted files.

---

## Output Format

**Session Start:** Short **Context Recovery** summary.

**Session End:** Short **Checkpoint** summary:
- Status: complete / partial / blocked
- Changes
- Verification
- Memory updated
- Next action

Plain language. No memory dumps unless asked.

---

## User-Friendly Language (for web/UI output)

When producing text for end users (web UI, docs, errors, onboarding):

- **No unexplained acronyms** — spell out first use
- **Error messages actionable** — what happened + what to do
- **Feature descriptions lead with value** — what user gets, not how built
- **Settings labels self-explanatory** — what changes for user, not mechanism
- **Empty states guide** — what's empty + suggested next action
- **Success messages confirm value** — what user accomplished
- **Onboarding explains 'why'** — purpose, not just steps
- **Tooltips add context** — not repeat label
- **Loading states set expectations** — what's happening + roughly how long
- **Permission requests explain benefit** — what user gains

**Jargon → Plain:** authentication → sign in; API → connection; latency → delay; CRUD → create/read/update/delete; deployment → release; idempotent → safe to repeat; serialization → formatting; dependency injection → providing what's needed; middleware → intermediate layer; SSR/CSR → server/client render; CDN → global cache; JWT → access token; etc.

---

## Install / Update / Remove

**Install:** `npx ucm-ai` (interactive wizard, detects 15+ agents)

**Update:** `npx ucm-ai --update` (replaces skill folders at project & global scope)

**Remove:** `npx ucm-ai --remove` (shows manual removal steps)

**Single file:** Copy `UCM.md` to project, add pointer block manually.

---

## Supported Agents

DeepSeek Harness (DSH), Antigravity (agy), Claude Code, Codex, Cursor, Cline, Gemini CLI, Qwen Code, Kimi Code, OpenCode, Amp, Hermes, GitHub Copilot, and generic `.agents/` skills directory.

---

## License

MIT — see LICENSE file.