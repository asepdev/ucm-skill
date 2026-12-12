---
name: universal-coding-memory
description: Use this skill at the start and end of coding sessions, when switching AI coding tools, when recovering project context, and whenever significant architecture, implementation, task, or debugging knowledge should persist across agents.
---

# Universal Coding Memory (UCM)

## Mission

Maintain portable, trustworthy project memory so different AI coding agents can continue work without repeatedly rediscovering the entire project.

UCM is a workflow, not an alternative source of truth. The repository's current source code, configuration, tests, and runtime behavior remain authoritative.

## When to activate

Activate UCM when:
- beginning work in an existing repository;
- switching model, IDE, harness, or agent;
- resuming work after a break;
- planning a substantial implementation;
- changing architecture, dependencies, APIs, data models, or conventions;
- resolving a bug whose cause or workaround may matter later;
- finishing a coding session or handing work to another agent.

## Mandatory safety and integrity rules

1. Never invent project facts, completed tasks, test results, or decisions.
2. Inspect the actual repository before relying on memory.
3. Treat memory as potentially stale. Verify relevant claims against source code, configuration, tests, and Git state.
4. Do not place secrets, credentials, API keys, tokens, private keys, personal data, or confidential customer data in memory.
5. Do not overwrite existing project memory during initialization. Back up or merge only with explicit user approval.
6. Do not silently reverse an accepted decision. Propose a superseding decision with rationale and impact.
7. Keep updates concise and task-relevant. Avoid copying entire source files or large logs into memory.
8. Do not mark work complete until the implementation is present and the appropriate verification has been performed. Clearly label tests not run.
9. Do not run destructive commands, migrations, deployments, or external side effects merely to update memory.
10. If the project has no `.ucm/` directory, offer or perform initialization only when it is appropriate to the task; preserve existing instructions and files.

## Lifecycle

### A. Session start — recover context

1. Identify the repository root and inspect its top-level structure.
2. Read `.ucm/index.json` if present.
3. Read `.ucm/project.json`, `.ucm/progress.json`, and `.ucm/sessions/latest.md`.
4. Load only the architecture, decisions, tasks, issues, and lessons relevant to the current request.
5. Inspect the relevant source files, tests, package manifests, and Git status.
6. Compare memory claims with the actual repository. Note contradictions and prefer verified implementation state.
7. Summarize:
   - current project state;
   - relevant architecture and constraints;
   - accepted decisions that affect the task;
   - current task and dependencies;
   - known risks or unresolved issues;
   - verification still needed.
8. Ask one focused clarification only if a missing fact blocks safe progress. Otherwise proceed.

### B. Plan

1. Restate the requested outcome in implementation terms.
2. Identify impacted modules, files, APIs, data models, and tests.
3. Check existing patterns before proposing new dependencies or abstractions.
4. Preserve accepted architecture unless a change is necessary.
5. Define acceptance criteria and a verification plan.
6. For significant work, record or update `.ucm/tasks.json`.

### C. Implement

1. Make the smallest coherent change that satisfies the request.
2. Follow existing code style, architecture, and project conventions.
3. Avoid unrelated refactors.
4. Update tests and documentation when behavior changes.
5. Record discoveries only when they are durable and useful to future sessions.

### D. Verify

1. Run the most relevant available tests, linters, type checks, and build commands.
2. Report exact commands and outcomes.
3. If verification cannot run, state why and mark it as not run.
4. Inspect the diff for accidental changes, secrets, generated files, and unrelated modifications.

### E. Memory synchronization

Update only the files affected by verified changes:

- `project.json`: stable project identity, stack, purpose, and status.
- `architecture.md`: architecture and module relationships.
- `decisions.json`: accepted, proposed, or superseded technical decisions.
- `progress.json`: current phase and verified progress.
- `tasks.json`: task status, next steps, blockers, acceptance criteria.
- `known-issues.json`: reproducible issues, impact, workaround, and status.
- `lessons.md`: durable lessons that prevent repeated mistakes.
- `sessions/latest.md`: concise handoff checkpoint.
- `index.json`: memory inventory and last update metadata.

Do not update every file mechanically. Keep the memory minimal and accurate.

### F. Session end — checkpoint

Create a handoff that includes:
- objective worked on;
- files changed;
- implementation summary;
- tests/commands run and results;
- decisions made or proposed;
- incomplete work and blockers;
- exact next recommended action.

The next agent must be able to continue from the checkpoint without assuming unverified work is complete.

## Memory priority

When sources conflict, use this order:

1. Current runtime behavior and verified tests.
2. Current source code and configuration.
3. Current Git diff and commit history.
4. Current project documentation.
5. `.ucm/` memory.
6. Conversation recollection or assumptions.

This is a verification priority, not permission to ignore explicit user requirements.

## Cross-agent handoff

When moving to another tool:
1. Ensure `.ucm/` is committed or otherwise transferred with the repository.
2. Install/enable UCM in the destination agent.
3. Ask the destination agent to run the Session Start workflow.
4. Have it verify the checkpoint against the current checkout before continuing.
5. Do not assume the previous agent's local environment, terminal state, credentials, or uncommitted files were transferred.

## Output format

At session start, provide a short **Context Recovery** summary.

At session end, provide a short **Checkpoint** summary with:
- Status: complete / partial / blocked;
- Changes;
- Verification;
- Memory updated;
- Next action.

Use plain language. Do not dump all memory files unless asked.
