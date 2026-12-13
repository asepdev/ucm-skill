---
name: ucm-user-friendly
description: Ensures AI output uses user-friendly language instead of developer jargon in web production results, UI text, and user-facing documentation
---

# UCM User-Friendly Language Skill

## Purpose

This skill ensures that all AI-generated output intended for **end users** (web UI, user-facing documentation, error messages, onboarding flows, help text) uses plain, accessible language — not developer jargon.

It applies when the task produces:
- Web pages, web apps, or UI components
- User-facing documentation (README for users, not developers)
- Error messages shown to users
- Onboarding, tooltips, empty states, success messages
- Settings labels, feature descriptions
- Any text a non-technical person will read

It does NOT apply to:
- Internal code comments
- Developer documentation (API refs, architecture docs)
- Commit messages, PR descriptions
- Configuration files, schemas
- Backend logic, database schemas

---

## Core Principle

> **Write for the user, not for the developer.**

If a user needs to understand what happened, what to do, or what something means — use words they know.

---

## Jargon → Plain Language Mapping

### Technical Terms → User Words

| Developer Jargon | User-Friendly Alternative |
|---|---|
| `authentication` | sign in / log in |
| `authorization` | permission / access |
| `API` | connection / integration |
| `endpoint` | address / URL |
| `payload` | data / information |
| `request/response` | call / reply |
| `latency` | delay / slowness |
| `throughput` | speed / capacity |
| `CRUD` | create, read, update, delete |
| `schema` | structure / format |
| `migration` | update / upgrade |
| `deployment` | release / launch |
| `provisioning` | setup / preparation |
| `orchestration` | coordination |
| `idempotent` | safe to repeat |
| `deterministic` | predictable |
| `race condition` | timing conflict |
| `deadlock` | stuck waiting |
| `memory leak` | memory buildup |
| `garbage collection` | cleanup |
| `serialization` | formatting / conversion |
| `deserialization` | parsing / reading |
| `instantiation` | creation |
| `instantiation` | creating |
| `dependency injection` | providing what's needed |
| `singleton` | single shared instance |
| `factory` | creator |
| `observer` | watcher |
| `listener` | responder |
| `handler` | responder |
| `callback` | follow-up action |
| `promise` | future result |
| `async/await` | wait for / then |
| `event loop` | task queue |
| `thread` | parallel task |
| `process` | running program |
| `container` | isolated environment |
| `orchestration` | coordination |
| `kubernetes` / `k8s` | container platform |
| `docker` | container tool |
| `CI/CD` | automated testing & release |
| `pipeline` | automated steps |
| `build` | compile / package |
| `artifact` | built output |
| `registry` | storage location |
| `namespace` | named space |
| `pod` | container group |
| `service` | network endpoint |
| `ingress` | entry point |
| `load balancer` | traffic distributor |
| `reverse proxy` | front door |
| `SSL/TLS` | secure connection |
| `certificate` | security credential |
| `OAuth` | secure sign-in |
| `JWT` | access token |
| `refresh token` | renew access |
| `scope` | permission level |
| `claim` | stated fact |
| `middleware` | intermediate layer |
| `router` | traffic director |
| `controller` | request handler |
| `model` | data structure |
| `view` | display template |
| `component` | UI piece |
| `props` | settings passed in |
| `state` | current data |
| `lifecycle` | creation to destruction |
| `hook` | extension point |
| `context` | shared data |
| `reducer` | state updater |
| `dispatch` | trigger update |
| `selector` | data picker |
| `memoization` | caching result |
| `virtual DOM` | UI blueprint |
| `reconciliation` | UI diffing |
| `hydration` | making interactive |
| `SSR` / `SSG` / `CSR` | server/pre-render/client render |
| `SEO` | search visibility |
| `meta tags` | page info for search/social |
| `canonical` | primary URL |
| `sitemap` | site directory |
| `robots.txt` | crawler rules |
| `CDN` | global cache |
| `edge` | nearby server |
| `cache` | saved copy |
| `invalidation` | clearing cache |
| `TTL` | expiry time |
| `etag` | version tag |
| `compression` | shrinking |
| `minification` | removing whitespace |
| `tree shaking` | removing unused code |
| `code splitting` | loading on demand |
| `lazy loading` | load when needed |
| `prefetch` | load early |
| `preload` | load now |
| `critical path` | essential resources |
| `above the fold` | first screen |
| `CLS` | layout shift |
| `LCP` | main content load |
| `FID` / `INP` | interaction delay |
| `TTFB` | server response |
| `FCP` | first paint |
| `TTI` | ready to use |
| `bundle` | packaged code |
| `chunk` | code piece |
| `module` | code unit |
| `transpilation` | version conversion |
| `polyfill` | compatibility fix |
| `babel` / `swc` / `esbuild` | code transformer |
| `webpack` / `vite` / `rollup` / `turbo` | bundler |
| `eslint` / `prettier` | code checker/formatter |
| `typescript` | typed JavaScript |
| `interface` | shape contract |
| `type` | data shape |
| `generic` | reusable type |
| `union` / `intersection` | combined types |
| `narrowing` | type refinement |
| `discriminated union` | tagged types |
| `type guard` | type check |
| `assertion` | type claim |
| `covariance` / `contravariance` | type flexibility |
| `infer` | deduce type |
| `conditional type` | if-then type |
| `mapped type` | transformed type |
| `template literal type` | string pattern type |
| `recursive type` | self-referencing type |
| `branded type` | tagged primitive |

---

## Rules for Web Production Output

### R-UF-01: No Unexplained Acronyms

**FORBIDDEN:** Using acronyms without first spelling them out in user-facing text.

**REQUIRED:** First use: "Application Programming Interface (API)". Later: "API".

**EXCEPTION:** Universally known acronyms: URL, HTTP, HTML, CSS, JSON, PDF, USB, WiFi, Bluetooth, AI, ML, GPU, CPU, RAM, SSD, OS, UI, UX.

### R-UF-02: Error Messages Must Be Actionable

**FORBIDDEN:** "Error 500: Internal Server Error", "TypeError: Cannot read property 'x' of undefined", "Validation failed: schema mismatch"

**REQUIRED:** "Something went wrong on our end. Please try again in a moment.", "We couldn't find that information. Please check and try again.", "That email address isn't valid. Please enter a valid email."

**PATTERN:** What happened (plain) → What user can do (action) → Support contact if needed

### R-UF-03: Feature Descriptions Focus on Value

**FORBIDDEN:** "Implements RESTful CRUD API with JWT authentication"

**REQUIRED:** "Lets you securely manage your data from anywhere"

**RULE:** Lead with what the user *gets*, not how it's *built*.

### R-UF-04: Settings Labels Are Self-Explanatory

**FORBIDDEN:** "Enable WebSocket fallback", "Configure CORS headers", "Set TTL for cache invalidation"

**REQUIRED:** "Use backup connection if main one fails", "Allow other sites to connect", "How long to keep saved copies"

**RULE:** Settings explain *what changes for the user*, not the mechanism.

### R-UF-05: Empty States Guide, Don't Just Inform

**FORBIDDEN:** "No data found", "Empty list", "0 items"

**REQUIRED:** "No projects yet. Create your first project to get started.", "No messages in this conversation. Send one to begin.", "No results match your search. Try different keywords."

**PATTERN:** State what's empty → Suggest next action

### R-UF-06: Success Messages Confirm Value

**FORBIDDEN:** "POST /api/v1/users 201 Created", "Record inserted", "Mutation successful"

**REQUIRED:** "Your account is ready. Welcome!", "Changes saved.", "Invitation sent to sarah@example.com."

**RULE:** Confirm what the user accomplished, not the technical operation.

### R-UF-07: Onboarding Explains 'Why', Not Just 'How'

**FORBIDDEN:** "Step 1: Enter API key. Step 2: Select webhook. Step 3: Save."

**REQUIRED:** "Connect your account so we can sync your data automatically. You'll find your API key in Settings → Integrations."

**RULE:** Each step explains the purpose, not just the action.

### R-UF-08: Tooltips Define, Don't Repeat

**FORBIDDEN:** Tooltip on "API Key" saying "Your API key"

**REQUIRED:** "A unique code that lets other apps securely access your account. Find it in Settings → Integrations."

**RULE:** Tooltip adds context the label doesn't provide.

### R-UF-09: Loading States Set Expectations

**FORBIDDEN:** "Loading...", "Processing...", spinner only

**REQUIRED:** "Loading your projects...", "Saving changes...", "Connecting to server... This may take a moment."

**RULE:** Tell the user what's happening and roughly how long.

### R-UF-10: Permission Requests Explain Benefit

**FORBIDDEN:** "Allow notifications?", "Access camera?", "Share location?"

**REQUIRED:** "Get notified when you receive messages — even when the app is closed.", "Scan QR codes to quickly add contacts.", "Show nearby coworkers on the map."

**RULE:** Lead with what the user gains.

---

## When This Skill Applies

**AUTOMATICALLY LOAD** when the task involves:
- Creating or editing UI components (React, Vue, Svelte, HTML)
- Writing user-facing documentation (getting started, help, FAQ)
- Designing error/empty/loading/success states
- Writing onboarding flows, tooltips, settings UI
- Reviewing existing UI text for clarity

**DO NOT LOAD** for:
- Backend API design
- Database schema
- Infrastructure/config
- Code comments, commit messages
- Developer-facing docs (API reference, architecture)

---

## Enforcement

Before delivering any user-facing text, run this quick check:

1. **Scan for jargon** — any term from the mapping table?
2. **Read aloud** — would a non-technical friend understand?
3. **Check actionability** — does every error/message tell them what to do?
4. **Verify value-first** — do feature descriptions lead with user benefit?

If any check fails, rewrite before delivering.

---

## Example Transformations

### Before (Developer Language)
> "The API endpoint returned a 401 Unauthorized due to an expired JWT. Please re-authenticate to obtain a new access token with valid scopes."

### After (User-Friendly)
> "Your session has expired. Please sign in again to continue."

---

### Before (Developer Language)
> "Enable CORS preflight caching with max-age 86400 to reduce OPTIONS requests."

### After (User-Friendly)
> "Allow other apps to connect faster by remembering permissions for 24 hours."

---

### Before (Developer Language)
> "WebSocket connection failed: ECONNREFUSED. Falling back to long-polling transport."

### After (User-Friendly)
> "Connection issue. Switching to backup method — you may notice slight delays."

---

### Before (Developer Language)
> "ValidationError: email field failed regex pattern ^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$"

### After (User-Friendly)
> "That doesn't look like a valid email address. Please check and try again."

---

## Integration with UCM Core

When UCM Core's **Session End — Checkpoint** creates the handoff, apply these rules to any user-facing summaries or next-actions written for non-technical stakeholders.

When UCM Core's **Session Start — Recover Context** reads `.ucm/sessions/latest.md`, if it contains user-facing language, verify it follows these rules before presenting to user.