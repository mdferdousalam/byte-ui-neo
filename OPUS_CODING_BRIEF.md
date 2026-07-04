# OPUS CODING BRIEF — HikmaUI Recovery & Improvement Plan

**Audience**: Claude Opus 4.8 (or any coding agent) executing work in this repository.
**Created**: 2026-07-04, from a verified audit of the repo, git history, and the live npm registry.
**Owner**: Md Ferdous Alam (npm: `mdferdousalam1989`, GitHub: `mdferdousalam`)

---

## 1. How to read this document

**This document supersedes every other planning/status `.md` file in this repo.** The repo root contains ~29 planning documents written between January and November 2025. They are stale, aspirational, and contradict each other and reality. Do **not** trust them as status sources. Known false/stale claims:

| Document | Stale claim | Verified reality |
|---|---|---|
| `ROADMAP.md`, `README.md` | "Phase 2 COMPLETE — 20/20 components" and also references packages that were later deleted locally | 20 components DO exist, but only in git HEAD (`packages/` is deleted in the working tree, uncommitted) |
| `CHECKPOINT_NOV_3_2025.md`, `SESSION_SUMMARY_NOV_3_2025.md` | "5/20 components complete (25%)" | Stale — all 20 were finished and published later the same day (`@hikmaui/components` 0.4.0→0.8.0 published 2025-11-02) |
| `MASTER-PLAN.md`, `COMPETITIVE-ANALYSIS.md` | Refer to the project as "Byte UI Neo" | That is the legacy brand; the npm package `byte-ui-neo@1.1.4` (July 2025) is the legacy SCSS framework built from `src/`. Modern brand is HikmaUI (`@hikmaui/*`) |
| `GAP_ANALYSIS.md` | "No CLI, no JIT, no config system" (written Jan 2025) | All three were built during 2025; the gaps listed there are mostly closed |
| `UTILITY_COVERAGE.md` | Claims are roughly accurate (1,240 utilities, arbitrary values, variants) but **unverified by tests** | Treat as hypotheses to verify, not facts |

**Rules of engagement:**
1. Work the tasks in order: Task 0 first (it is blocking), then P0 → P1 → P2 → P3. Section 8 (hikma-state) is an independent project and can be done any time after Task 0.
2. Verify every acceptance criterion before marking a task done. Copy-paste verification commands are in Section 10.
3. Package manager is **pnpm** (`pnpm@8.15.3` pinned in root `package.json`). Never use `npm install` or `npm publish` inside this repo (see Section 9 for why — it already broke a published package once).
4. Commit messages: conventional-commit style (`feat:`, `fix:`, `docs:`, `test:`, `ci:`). **Never add `Co-Authored-By` lines.**
5. Anything requiring npm publish or GitHub pushes: prepare everything, verify the tarball, then confirm with the user before publishing.

---

## 2. Ground truth (verified 2026-07-04)

### 2.1 The two systems in this repo

| | Legacy system | Modern system |
|---|---|---|
| **Location** | `src/` (~120 SCSS files + 8 vanilla JS files) — present on disk | `packages/` — **deleted in working tree, fully recoverable from git HEAD** |
| **npm package** | `byte-ui-neo@1.1.4` (published July 2025) | `@hikmaui/core@0.3.0`, `@hikmaui/components@0.8.0`, `@hikmaui/cli@0.4.0`, `@hikmaui/postcss@0.2.0`, `@hikmaui/vite@0.2.0` (all published 2025-11-02) |
| **Build** | webpack (`webpack.config.js`, dev server port 9000) → `dist/byte-ui-neo.min.css` (78 KB) | turbo + per-package tsup/vite builds |
| **Tech** | Sass + vanilla JS | TypeScript, React 18/19 peer dep, zero runtime deps |
| **State** | Complete and mature; keep as-is | The strategic product; needs recovery + fixes |

### 2.2 Repo working-tree state

- Uncommitted **deletions**: all of `packages/` (cli, components, core, docs-site, postcss, vite), `examples/demo/`, `demo/index.html`. Confirmed recoverable: `git ls-tree HEAD packages/` lists all six packages; `packages/components/src/components/` in HEAD contains all 20 components (Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Card, Checkbox, DropdownMenu, Input, Modal, Pagination, Progress, Radio, Select, Skeleton, Switch, Tabs, Toast, Tooltip).
- Uncommitted **modifications**: nearly every root `.md` file plus `.gitignore`, `hikma.config.js`, `index.html`, `package.json`, and `docs/`. Review `git diff` on these before committing anything — do not blindly restore or blindly commit them.
- **Zero test files anywhere** on disk or in HEAD (no `*.test.*`, no `__tests__/`). `vitest.config.js` exists at root and references `./tests/setup.js`, which does not exist.
- **No CI**: no `.github/` directory on disk or in HEAD.
- Root `package.json`: name `hikmaui`, v0.1.0, private, workspaces `packages/*` + `examples/*`, turbo pipeline (`build`, `dev`, `test`, `lint`, `clean`), changesets configured.

### 2.3 Published npm packages — verified status

| Package | Version | Published | Status |
|---|---|---|---|
| `@hikmaui/core` | 0.3.0 | 2025-11-02 | OK. Zero-dep core: JIT compiler, `cx`/`cn`/`cva` utilities |
| `@hikmaui/components` | 0.8.0 | 2025-11-02 | **BROKEN — uninstallable.** Published with `"dependencies": { "@hikmaui/core": "workspace:*" }`. npm cannot resolve the `workspace:` protocol, so `npm install @hikmaui/components` fails for every user. Root cause: published with `npm publish` instead of `pnpm publish` (pnpm rewrites `workspace:*` to a real semver at pack time) |
| `@hikmaui/cli` | 0.4.0 | 2025-11-02 | Published; end-to-end behavior against the registry unverified |
| `@hikmaui/postcss` | 0.2.0 | 2025-11-02 | OK |
| `@hikmaui/vite` | 0.2.0 | 2025-11-02 | OK |
| `byte-ui-neo` | 1.1.4 | 2025-07-11 | Works, but: license `ISC` on npm vs `MIT` LICENSE file in this repo; `"test": "echo \"Error: no test specified\" && exit 1"` |
| `hikma-state` | 1.0.0 | 2025-07-11 | Separate project (see Section 8). Placeholder author `"Your Name <your.email@example.com>"`, no README on npm, no `repository` field, `typescript` listed as a **runtime** dependency |

Unscoped name `hikmaui` is **not** taken on npm (404) — available if ever wanted.

---

## Task 0 — Recover the monorepo (BLOCKING — do this first)

**Why**: The source for all five published `@hikmaui/*` packages and the 43%-complete docs site exists only in git HEAD. Every other task depends on it.

**Steps:**
1. Restore the deleted paths (deletions are uncommitted, so this is a pure working-tree operation):
   ```bash
   git restore packages/ examples/ demo/
   ```
2. Install and build:
   ```bash
   pnpm install
   pnpm build   # runs turbo build across workspaces
   ```
3. Fix any build breakage (likely candidates: node version drift, stale lockfile entries for workspace packages). Do not upgrade dependencies to fix builds unless required — minimal intervention.
4. Confirm the docs site builds: `cd packages/docs-site && pnpm build` (Next.js 14; previously produced 15 static pages).
5. Commit the restoration as its own commit:
   ```bash
   git add packages/ examples/ demo/
   git commit -m "restore: recover @hikmaui monorepo packages and examples from HEAD"
   ```
   Leave the modified root `.md` files uncommitted for now — they are handled in Task P1-4.

**Acceptance criteria:**
- `ls packages/` shows: `cli components core docs-site postcss vite`
- `pnpm build` exits 0 for all packages
- `git status` no longer shows deleted `packages/*` paths
- `ls packages/components/src/components | wc -l` → 20

---

## P0 — Critical fixes (broken things users hit today)

### P0-1: Fix and republish `@hikmaui/components` (0.8.0 → 0.8.1)

**Why**: v0.8.0 is uninstallable for every npm user due to the leaked `workspace:*` dependency. This is the flagship package.

**Steps:**
1. In `packages/components/package.json`: bump version to `0.8.1`. Keep the dependency as `"@hikmaui/core": "workspace:*"` in source — that is correct for a pnpm workspace.
2. Verify the packed tarball rewrites it:
   ```bash
   cd packages/components
   pnpm pack
   tar -xzf hikmaui-components-0.8.1.tgz -O package/package.json | grep -A2 dependencies
   # MUST show "@hikmaui/core": "0.3.0" (or ^0.3.0), NOT "workspace:*"
   ```
3. Trim the npm `description` field — the current one is a 250+ char marketing paragraph. One sentence: `"20 production-ready React components for HikmaUI — zero dependencies beyond React."`
4. Publish **with pnpm** after user confirmation: `pnpm publish --access public` from `packages/components/`.
5. Smoke-test the published package from a clean temp dir (Section 10.3).
6. Deprecate the broken version: `npm deprecate @hikmaui/components@0.8.0 "Broken release (unresolvable workspace:* dependency) — use >=0.8.1"`.

**Acceptance criteria:**
- Fresh `npm install @hikmaui/components react react-dom` succeeds in an empty project
- `import { Button } from '@hikmaui/components'` type-checks and renders

### P0-2: Verify `@hikmaui/cli@0.4.0` end-to-end

**Why**: The CLI (`hikma init`, `hikma add`, `hikma doctor`, plus `list`/`diff`/`remove`/`theme`) was published the same night as the broken components package and has never been verified against the live registry.

**Steps:**
1. In a scratch directory, scaffold a Vite React app, then run the published CLI: `npx @hikmaui/cli init`, `npx @hikmaui/cli add button card input`, `npx @hikmaui/cli doctor`.
2. The CLI copies component templates from `packages/cli/templates/components/` — check the copied files compile in the target app.
3. Fix any breakage found (template drift vs `packages/components/src/`, wrong import paths, package-manager detection); bump to 0.4.1 and republish with `pnpm publish` (after user confirmation).

**Acceptance criteria:** All 7 CLI commands run without error in a fresh Vite React project; `hikma doctor` passes its 8 health checks; added components compile.

---

## P1 — Quality foundation (nothing here exists today)

### P1-1: Test infrastructure + component tests

**Why**: A published component library with zero tests. The docs claim "production-ready" and "WCAG 2.1 AA" with no evidence.

**Steps:**
1. Add dev deps to `packages/components`: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`.
2. Create `packages/components/vitest.config.ts` (jsdom environment, globals, setup file) and `packages/components/tests/setup.ts` (imports `@testing-library/jest-dom`). Also fix or delete the root `vitest.config.js` that points at the nonexistent `./tests/setup.js`.
3. Write tests in `packages/components/src/components/<Name>/__tests__/<Name>.test.tsx`. Establish the pattern on three representative components first:
   - **Button** (simple): renders, variants apply classes, onClick fires, `disabled` blocks interaction, has accessible role.
   - **Input** (form): controlled value, validation states, label association (`aria-describedby` for errors).
   - **Modal** (overlay): portal render, focus trap on open (exercises `useFocusTrap` from `src/core/accessibility.ts` / `src/lib/accessibility.ts`), Escape closes, focus restore on close, `aria-modal`/`role="dialog"`.
4. Replicate across the remaining 17 components. Target: every component has at minimum render + interaction + one ARIA assertion.
5. Wire `test` script into turbo pipeline so `pnpm test` at root runs them.

**Acceptance criteria:** `pnpm test` at repo root runs and passes; every one of the 20 components has a test file; Modal/DropdownMenu/Tooltip tests assert keyboard behavior.

### P1-2: CI pipeline

**Why**: No `.github/` exists. Regressions are currently invisible.

**Steps:** Create `.github/workflows/ci.yml`: trigger on `push` to `main` + all PRs; steps: checkout → `pnpm/action-setup` (pnpm 8.15.3) → `actions/setup-node` (Node 20, pnpm cache) → `pnpm install --frozen-lockfile` → `pnpm build` → `pnpm lint` → `pnpm test`. Add a second job that builds the legacy webpack bundle (`npx webpack --mode production`) so `src/` regressions are caught too.

**Acceptance criteria:** Workflow file exists and passes on a push; a deliberately broken test fails the pipeline.

### P1-3: License consistency

**Why**: Repo LICENSE file is MIT; `byte-ui-neo` and `@hikmaui/*` publish metadata varies (byte-ui-neo says ISC).

**Steps:** Set `"license": "MIT"` in every `package.json` (root, all `packages/*`); ensure each publishable package ships the LICENSE file (add to `files` array or copy into package dirs). byte-ui-neo's npm metadata gets corrected on its next publish — no need to publish solely for this.

**Acceptance criteria:** `grep -r '"license"' package.json packages/*/package.json` shows only MIT.

### P1-4: Documentation truth reset

**Why**: ~29 stale planning docs at root actively mislead any human or agent reading the repo (they misled the audit that produced this document until checked against git/npm).

**Steps:**
1. Create `docs/archive/` and move these root files into it (git mv, preserve history): `ADVANCED-FEATURES.md`, `CHECKPOINT_NOV_3_2025.md`, `COMPETITIVE_ROADMAP_PROGRESS.md`, `COMPETITIVE-ANALYSIS.md`, `DOCS_SITE_TODO.md`, `FOUNDATION_COMPLETE.md`, `GAP_ANALYSIS.md`, `GEMINI.md`, `IMPLEMENTATION-ROADMAP.md`, `MASTER-PLAN.md`, `NEXT-STEPS.md`, `OPTIMIZATION-GUIDE.md`, `PERFORMANCE.md`, `PHASE-2-ROADMAP.md`, `PROGRESS_REPORT.md`, `README-DEV.md`, `README-IMPLEMENTATION.md`, `ROADMAP.md`, `SESSION_SUMMARY_NOV_3_2025.md`, `SESSION_SUMMARY_NOV_3_CONTINUED.md`, `SESSION_SUMMARY.md`, `STRATEGIC-PLAN-UPDATED.md`, `STRATEGIC-PLAN.md`, `UTILITY_COVERAGE.md`, `WEEK_5_6_PROGRESS.md`. Keep at root: `README.md`, `CONTRIBUTING.md`, `CONFIG_GUIDE.md`, `CLAUDE.md`, this file.
2. Before archiving, review the uncommitted modifications on these files (`git diff <file>`) — if a diff contains real content improvements, keep them; if noise, discard with `git restore <file>`.
3. Rewrite `README.md` to match reality: what HikmaUI is, the two systems (legacy byte-ui-neo / modern @hikmaui), install instructions that actually work post-P0-1, honest status table.
4. Update `CLAUDE.md`: remove "packages currently deleted" language after Task 0; point to this brief.

**Acceptance criteria:** Root has ≤6 markdown files; README install instructions verified by actually running them.

---

## P2 — Docs site completion (`packages/docs-site`, Next.js 14)

**Why**: 43% done (Days 1–3 of 7). A component library without docs doesn't get adopted. The old plan lives in `DOCS_SITE_TODO.md` (archived by P1-4); the concrete remaining work is reproduced here so you don't need that file.

Existing after Task 0: app shell, `components/site/Navigation.tsx`, `Sidebar.tsx`, theme toggle, `components/docs/CodeBlock.tsx`, `ComponentPreview.tsx`, `lib/components.ts` metadata, and 5 component pages (Button, Input, Card, Modal, Select).

**Steps, in order:**
1. **15 remaining component pages** — follow the existing 5 pages' structure (preview + code tabs, props table, accessibility notes): Alert, Toast, Progress, Skeleton, Badge, Checkbox, Radio, Switch, Tabs, Accordion, Breadcrumb, Pagination, DropdownMenu, Tooltip, Avatar.
2. **Guides**: `/docs/installation`, `/docs/getting-started`, `/docs/cli`, `/docs/migration` (from Tailwind/shadcn). Every code snippet must be copy-paste verified against the published packages.
3. **Search**: Cmd+K palette over component/guide metadata in `lib/components.ts` (client-side; no external service).
4. **Playground** (optional — do last): split-pane live editor. Prefer Sandpack or a lightweight `iframe` + esbuild-wasm approach over the CodeMirror plan in the old TODO if simpler.
5. **SEO + deploy**: metadata/OG tags per page, sitemap, then Vercel deploy (ask user for the Vercel account/project decision before deploying).

**Acceptance criteria:** `pnpm build` in docs-site outputs pages for all 20 components + 4 guides with zero build errors; search finds every component; deployed URL loads (post user approval).

---

## P3 — Competitive gaps (scoped; do after P0–P2)

**Why**: `UTILITY_COVERAGE.md` (archived) claims ~1,240 utilities (~62% of Tailwind), arbitrary-value `[...]` syntax, and `hover:`/`dark:`/responsive variants — all unverified.

**Steps:**
1. **Verify the claims first**: write JIT compiler tests in `packages/core` that assert generation of representative utilities per category, arbitrary values (`w-[342px]`, `bg-[#1da1f2]`), and stacked variants (`dark:md:hover:bg-primary-600`). Fix what fails.
2. **Fill measured gaps** — categories absent from the coverage report and likely missing: interactivity (`cursor-*`, `select-*`, `pointer-events-*`, `touch-*`), scroll (`scroll-snap-*`, `scroll-m*/p*`, `overscroll-*`), tables, columns, `aspect-*`, `object-*`, `will-change-*`, `accent-*`, `caret-*`, SVG (`fill-*`, `stroke-*`), `line-clamp-*`, `divide-*`, `ring-*`. Target ~85% Tailwind parity; document the deliberate exclusions.
3. **Stretch (require explicit user opt-in before starting)**: Vue adapter package, VS Code IntelliSense extension.

**Acceptance criteria:** JIT test suite covers every claimed category; a parity table (generated by the tests, not hand-written) lands in `packages/core/COVERAGE.md`.

---

## 8. hikma-state (separate project — independent of everything above)

**Why**: `hikma-state@1.0.0` is live on npm with embarrassing metadata (placeholder author, no README, no repo link) and its source is **not on this machine** — it exists only at **github.com/mdferdousalam/HikmahState** (verified identical: same name/version/keywords, TypeScript, updated the day it was published).

**Steps:**
1. Clone next to this repo:
   ```bash
   git clone https://github.com/mdferdousalam/HikmahState.git \
     ~/Documents/Documents/ferdous_persaonal/projects/hikma-state
   ```
2. Fix `package.json`:
   - `"author": "Md Ferdous Alam"`
   - Add `"repository": { "type": "git", "url": "git+https://github.com/mdferdousalam/HikmahState.git" }`, `"homepage"`, `"bugs"`
   - Move `typescript` from `dependencies` to `devDependencies` (a state library must not drag the TS compiler into consumers' `node_modules`)
   - Add `"description"`, `"files": ["dist"]`, and proper `"exports"` map
3. Add `LICENSE` (MIT) and a real `README.md`: what it is, install, API with usage examples (read `src/` to document the actual API — do not invent one), comparison note vs Zustand/Jotai given the keywords.
4. Add at least smoke tests (package already declares `"test": "jest"` — install jest + ts-jest, or switch to vitest for consistency).
5. Bump to `1.0.1`, build, verify tarball (`npm pack --dry-run` — no `workspace:` issues here, plain repo), publish after user confirmation.
6. Push the fixes back to the GitHub repo.

**Acceptance criteria:** npm page for `hikma-state@1.0.1` shows real author, README, and GitHub link; `npm install hikma-state` in a temp project + a 5-line usage snippet from the README works.

---

## 9. Conventions (read before writing any code)

- **pnpm only.** The `@hikmaui/components@0.8.0` disaster happened because `npm publish` shipped a raw `workspace:*` protocol. `pnpm publish` rewrites workspace deps at pack time. There is no valid reason to run npm write-commands in this repo.
- **Publish checklist** (every package, every time): bump version → `pnpm build` → `pnpm pack` → inspect tarball `package.json` for `workspace:`/missing files → get user confirmation → `pnpm publish --access public` → temp-dir install smoke test → deprecate broken predecessors if applicable.
- **Component structure** (`packages/components/src/components/<Name>/`): `<Name>.tsx` (implementation), `<Name>.ts` (types + CVA variant definitions), `index.ts` (public exports), `__tests__/<Name>.test.tsx`.
- **Variants**: use the in-house CVA implementation from `@hikmaui/core` (`cva`, `cx`, `cn`) — never add `class-variance-authority`, `clsx`, or `tailwind-merge` as dependencies. Zero-runtime-dependency policy is the product's core selling point.
- **Accessibility**: WCAG 2.1 AA is a hard requirement. Reuse what exists instead of reimplementing: React hooks in `packages/components/src/lib/accessibility.ts` (`useFocusTrap`, `useKeyboardNav`, `useAriaAnnounce`, `useClickOutside`, `useEscapeKey`, `usePreventScroll`); framework-agnostic utilities in `packages/components/src/core/accessibility.ts` (`trapFocus`, `getFocusableElements`, `announceToScreenReader`, `getContrastRatio`, `KEYS`, `ARIA_ROLES`).
- **Legacy `src/` (byte-ui-neo)**: maintenance-only. Don't port features into it; don't break its webpack build (CI job from P1-2 guards it).
- **Commits**: conventional-commit prefixes, no `Co-Authored-By` lines, one logical change per commit.

## 10. Verification appendix (copy-paste)

**10.1 Monorepo health:**
```bash
pnpm install && pnpm build && pnpm test && pnpm lint
```

**10.2 Tarball inspection (before ANY publish):**
```bash
cd packages/<pkg> && pnpm pack
tar -xzf *.tgz -O package/package.json | grep -E 'workspace:|"version"|"main"|"types"'
# 'workspace:' appearing here = DO NOT PUBLISH
```

**10.3 Published-package smoke test:**
```bash
cd "$(mktemp -d)" && npm init -y >/dev/null
npm install @hikmaui/components@latest react react-dom   # must exit 0
node -e "console.log(Object.keys(require('@hikmaui/components')))"
```

**10.4 CLI end-to-end:**
```bash
cd "$(mktemp -d)" && npm create vite@latest app -- --template react-ts && cd app
npx @hikmaui/cli init --yes && npx @hikmaui/cli add button && npx @hikmaui/cli doctor
```

**10.5 Docs site:**
```bash
cd packages/docs-site && pnpm build   # count output pages; expect 20 components + guides
```

**10.6 Legacy build guard:**
```bash
npx webpack --mode production && ls -la dist/byte-ui-neo.min.css
```
