# ECM+ UI/UX audit: environment setup

Phase 0 record. Prepared 2026-12-13 against `ecm-branding-website` at `6ac07f7` on `main`.

Host: Windows 11, Claude Code 2.1.322 (desktop app), Node 24.16.0, npm 11.16.0. Site under audit: Next.js 15.5 dev server at http://localhost:3000.

## Status

| Capability | Status |
| --- | --- |
| Frontend Design | Installed and discoverable |
| Impeccable | Installed, discoverable, detection engine verified. Project `init` is still pending (it is an interview, see below). |
| UI UX Pro Max | Installed and discoverable. **Search is blocked: Python 3 is not installed.** |
| Playwright MCP | Configured, reports connected, and verified end to end against http://localhost:3000 |

No ECM+ application code or tracked file was changed. `git status` shows only new, untracked files (listed at the end).

## What existed before

- User-level skills: `find-skills`, `multi-model-development-workflow`. None overlap with this audit.
- The `frontend-design` plugin was installed, but only for another project (`C:\Users\acer\Desktop\CTC\ECM_BPM\ECM`). It was not active for this repo, so the copy installed here is not a duplicate.
- No Playwright MCP server in any scope.
- No browser-testing setup in the repo (no Playwright dependency in `package.json`). A Playwright browser cache already existed on the machine (`chromium-1243`) and was reused.

## Installed skills

All are installed at project level, in `.claude/skills/` in this repo.

| Skill | Source | Version | Method |
| --- | --- | --- | --- |
| `frontend-design` | anthropics/skills | commit `c82f95b` (the skill has no version field) | `skills` CLI 1.10.1, copied |
| `impeccable` | pbakaus/impeccable | 4.13.11, detection engine 0.1.46 | `impeccable` installer, no hooks |
| `ui-ux-pro-max` | nextlevelbuilder/ui-ux-pro-max-skill | CLI 2.15.0 | `uipro init` |
| `design-system`, `design`, `ui-styling`, `brand`, `banner-design`, `slides` | Same UI UX Pro Max bundle | 1.0.0 (`design` is 2.1.0) | Installed together by `uipro init` |

Impeccable also installed five Claude Code agents in `.claude/agents/`: `impeccable-asset-producer`, `impeccable-documenter`, `impeccable-finish-reviewer`, `impeccable-manual-edit-applier` and `impeccable-motion-reviewer`.

The UI UX Pro Max installer brings its whole bundle. `slides`, `banner-design` and `brand` are not needed for this audit; they were left as installed.

## Install commands, checked against the official repositories

Every command was compared with the repository README, and every npm package with its registry entry (publisher and linked repository), before anything ran.

| Tool | Suggested command | Command used | Why it differs |
| --- | --- | --- | --- |
| Frontend Design | `npx skills add anthropics/skills --skill frontend-design -a claude-code` | `npx -y skills@1.10.1 add anthropics/skills --skill frontend-design -a claude-code -y --copy` | Pinned the version, ran without prompts, copied rather than symlinked (Windows). |
| Impeccable | `npx skills add pbakaus/impeccable -a claude-code` | `npx -y impeccable@4.13.11 install --providers=claude --scope=project --no-hooks -y` | The official README installs with `npx impeccable install`, not the `skills` CLI. See "Configuration choices" for `--no-hooks`. |
| UI UX Pro Max | `npx ui-ux-pro-max-cli init --ai claude` | `npx -y ui-ux-pro-max-cli@2.15.0 init --ai claude` | Matches the README, which names `ui-ux-pro-max-cli` as the package and warns that the old `uipro-cli` is stale. Version pinned. |
| Playwright MCP | `claude mcp add playwright npx @playwright/mcp@latest` | `claude mcp add playwright -s local -- cmd /c npx @playwright/mcp@latest` | Matches the README. On native Windows, Claude Code needs `cmd /c` in front of `npx` for stdio servers. |

Package provenance:

- `skills` 1.10.1: published by vercel-labs, repository vercel-labs/skills.
- `impeccable` 4.13.11: published by paulbakaus, repository pbakaus/impeccable.
- `ui-ux-pro-max-cli` 2.15.0: published by mrgoonie, a top contributor to nextlevelbuilder/ui-ux-pro-max-skill. The package name and `uipro` command match the repository's `cli/package.json`.
- `@playwright/mcp` 0.0.87: published by Microsoft, repository microsoft/playwright-mcp.

## Configuration choices

- **Skills at project level.** The files are in the repo but not committed. Commit them, or add them to `.gitignore`, as you decide.
- **Playwright MCP in local scope.** It is stored privately in `~/.claude.json` for the path `D:/CTC_Projects/ecm-branding-website`, so nothing about it is in the repo. It uses Playwright's default persistent browser profile (Chrome), not your own Chrome profile.
- **Impeccable's design hook was not installed.** The hook scans every UI file the agent edits, and it runs even when you decline the agent's own commands. Phase 0 and Phase 1 edit nothing, so it has no job yet. To add it before approved UI changes, run `npx impeccable install --providers=claude --scope=project` again and accept the hook.
- **Telemetry is off.** Impeccable has `"telemetry": false` in `~/.impeccable/config.json`, and every installer ran with `DO_NOT_TRACK=1`.
- **No existing configuration was overwritten.**

## Verification

**Discoverability.**
- A fresh headless Claude Code run in this repo listed all nine skills and the five Impeccable agents, with `playwright` loaded as a local MCP server.
- The setup session also picked up all nine skills once it worked on a file inside the repo. Two of them are listed with a scope prefix: `ecm-branding-website:design` and `ecm-branding-website:slides`.

**Frontend Design.** Discoverable. No further setup needed.

**Impeccable.**
- The bundled engine (0.1.46) scanned the rendered home page with `detect --json http://localhost:3000/`. Exit code 2 means findings: there were 31. They are kept as Phase 1 input and have not been reviewed.
- `/impeccable init` is pending. It explores the code, asks up to three rounds of product questions (users, purpose, constraints), and writes `PRODUCT.md` at the repo root. It does not change application code. It has to run in a session where the skill is loaded.

**UI UX Pro Max.** The data files (`colors.csv`, `typography.csv`, `ux-guidelines.csv`, `styles.csv` and others) and `scripts/search.py` are present. The design-system search was not run because Python is missing.

**Playwright MCP.**
- `claude mcp get playwright` reports `✔ Connected`.
- An end-to-end check drove the server over stdio, the way Claude Code does, in headless mode with a temporary profile:
  - The server is Playwright 1.66.0-alpha and exposes 25 tools.
  - `browser_navigate` opened http://localhost:3000/. The page title was "ECM Plus — Documents, correspondence, processes, meetings".
  - Screenshots were taken at 1440×900 and 390×844.
  - `browser_snapshot` returned an accessibility tree with 554 element refs. The first heading was "From document to decision, in one suite."
  - `browser_console_messages` read the console.
  - `browser_close` closed the browser cleanly.

## Missing dependencies

**Python 3**, which UI UX Pro Max needs for `scripts/search.py` (standard library only). Only the Microsoft Store `python` alias is present. The skill tells agents not to install Python themselves, so this is left to you:

```powershell
winget install Python.Python.3.12
```

Then, from the repo root in a new terminal:

```powershell
python .claude/skills/ui-ux-pro-max/scripts/search.py "enterprise document management saas" --design-system -p "ECM+"
```

## Limitations

- **Playwright MCP tools load only at session start.** The setup session can use the new skills, but not the Playwright MCP tools. To use Playwright MCP, run the audit in a new Claude Code session opened in `D:\CTC_Projects\ecm-branding-website`. The desktop app's built-in browser pane already works in the setup session.
- **The terminal `claude` CLI login has expired.** Its OAuth session could not be refreshed. This affects only command-line use, not the desktop app. Run `claude` in a terminal, then `/login`.
- **The dev server must be running at http://localhost:3000.** It is currently running from the setup session, through the launch config at `D:\CTC_Projects\.claude\launch.json`. If it stops, run `npm run dev` from the repo root.
- **Playwright MCP may change version.** It follows `@latest`; it was 0.0.87 at setup.
- **The GitHub CLI is not signed in.** It was not needed: the public repositories were read over HTTPS.
- **Early observation (Phase 1 input, not analysed yet).** The home page logs a React hydration mismatch in development, and Next.js shows its "1 Issue" badge.

## Files added

In the repo (untracked):

- `.claude/skills/` with the nine skills above
- `.claude/agents/impeccable-*.md` (five files)
- `skills-lock.json` (the `skills` CLI lock for `frontend-design`)
- `docs/ui-ux-audit/environment-setup.md` (this file)

Outside the repo:

- `~/.claude.json`: the `playwright` entry for this project's path
- `~/.impeccable/config.json`: telemetry set to off
- `~/.impeccable/bin/0.1.46/`: the detection engine
- `D:\CTC_Projects\.claude\launch.json`: dev-server config for the desktop app's browser pane
