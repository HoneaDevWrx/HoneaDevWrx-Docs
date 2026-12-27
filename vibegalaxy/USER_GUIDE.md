# VibeGalaxy — End-User Guide

Welcome to **VibeGalaxy** from **HoneaDevWrx** — your virtual AI software development studio for Windows and Linux, available as both a desktop Studio GUI and a standalone interactive terminal CLI (`vibeglxy` / `vibegalaxy`). Act as the Stakeholder while role-based virtual developers collaborate in isolated Git worktrees using your own installed AI CLI coding engines (`agy`, `claude`, `codex`, `copilot`, `gemini`).

> **Two Interfaces, One Shared License:** Both the desktop Studio GUI and [VibeGalaxy CLI](cli.html) share your local workspace and Git worktrees, and **one `VGX-...` license key (or the Free BASIC tier) unlocks both GUI and CLI**.

---

## 1. Installation & Local Data Directories

| Platform & Channel | Format & Notes | Local Data Directory |
| :--- | :--- | :--- |
| **Windows 10/11 (Microsoft Store — Coming Soon)** | Microsoft Store package (Coming Soon) with automatic Store updates and host CLI discovery. | `%USERPROFILE%\.vibegalaxy` |
| **Windows 10/11 — Studio GUI (Online/Offline Installer)** | Online & Offline `.exe` installers (`VibeGalaxy-Online-Setup-<version>-win-x64.exe` / `VibeGalaxy-Setup-<version>-win-x64.exe`) supporting Per-User or All-Users install and managed updates. | `%LOCALAPPDATA%\VibeGalaxy` |
| **Linux — Studio GUI (Online/Offline Installer)** | Online & Offline `.run` installers supporting Per-User or Global `/opt` install, desktop launcher, `vibegalaxy-gui`, and managed updates. | `$XDG_DATA_HOME/vibegalaxy` (`~/.local/share/vibegalaxy`) |
| **VibeGalaxy CLI (`vibeglxy` / `vibegalaxy`)** | Standalone Microsoft Store package (Coming Soon) or Windows/Linux `.exe` / `.run` installers. No graphical desktop required — ideal for SSH and headless servers. See [cli.html](cli.html). | Shares the matching directory above |

> **WSL2 Tip:** Keep your Git repositories and VibeGalaxy workspaces on a native Linux path (for example `~/src`) rather than `/mnt/c` or `/mnt/d` for fast, reliable Git worktree performance.

---

## 2. Your First Project Cycle in 5 Minutes

1. **Create a Project Folder (1 Click):** Open **Project Folders / Epics** and click **+ Create Project Folder** (or run `/epic create-folder` in CLI) to initialize a safe local folder with a starter `README.md` and initial checkpoint commit — or attach an existing folder. Your main files stay untouched while virtual assistants work in separate private workspaces.
2. **Connect an AI Assistant:** Open **AI Assistants / Onboarding**, click **Rescan**, and sign in to at least one installed tool (`claude`, `codex`, `copilot`, `gemini`, `agy`, or local `neural`). External provider subscriptions are billed separately. On **BASIC**, pick your active assistant; on **PRO+**, multiple assistants work side by side.
3. **Add a Goal (Epic):** Describe what you want built — add a title, goal, and acceptance notes linked to your project folder.
4. **Hold Planning Meeting:** Go to **Team Meetings → Planning**, pick a team (such as **Core Team**), review the plan, and start work.
5. **Compare Changes, Open Preview & Accept:** As tasks finish, open **Reviews & Previews** to inspect side-by-side diffs, click **Open Preview** to try peer-approved changes safely, and click **Accept** (or **Request Changes**).

> **Need plain-language definitions?** See [glossary.html](../glossary.html). For recent updates, see [changelog.html](changelog.html).

---

## 3. First Launch & Interactive Demo Mode

VibeGalaxy includes a built-in, zero-setup **Interactive Demo Mode** backed by an isolated sample project (*TaskPulse*) so you can walk through every studio page without installing any external AI CLI or spending tokens:

- **Guided 10-Step Walkthrough:** Explore pre-populated screens across Virtual Office, Team Studio, Epics, Sprint Board, Ceremonies, Virtual PRs, Governance, Sprint History, AI Engines, and Models & License — plus the **Play Office Demo** animation showcase.
- **Adaptive Technical Depth:** Set your stakeholder communication preference (`None`, `Small`, `Medium`, or `High`) so ceremonies, status updates, and demo launch instructions match your background.
- **Clean Isolation:** Exiting Demo Mode leaves your real studio workspace and repositories untouched.

---

## 4. Connecting AI Assistants (Local Neural Studio & CLI Tools)

VibeGalaxy charges zero API markup — assistants run directly on your own hardware or locally authenticated subscriptions:

| Provider | ACP Process / Adapter | Sign-In / Requirements |
| :--- | :--- | :--- |
| **Neural Studio (Local Models)** | `neural acp --agent` (zero per-token cloud fee) | Multi-member VibeGalaxy Team MCP requires **Neural Studio Pro or Ultimate** with Air-Gap OFF (`"defaultAirgap": false` in `<install-dir>/install-profile.json`) |
| **Claude Code** | `claude-agent-acp` (npm: `@agentclientprotocol/claude-agent-acp`) | `claude auth login` |
| **GitHub Copilot CLI** | `copilot --acp --stdio` (built-in; no adapter required) | `copilot login` |
| **OpenAI Codex** | `codex-acp` (npm: `@agentclientprotocol/codex-acp`) | `codex login` |
| **Antigravity & Gemini CLI** | `agy` / `gemini` (auto-discovered from `PATH`) | In-app sign-in window (`agy login` / `--no-browser`) or terminal fallback |

- **Workspace Profiles & Word Document Reviews:** Switch anytime among **4 Workspace Profiles** (*Software Development*, *Office & Documents*, *Research & Operations*, *General Workspace*) with matching starter role packs (`/team role-pack`) and read-only Word (`.docx`) review excerpts.

- **In-App Sign-In & Auto-Rescan:** Click **Sign In** in Onboarding to view verification URLs and device codes with one-click open/copy actions; VibeGalaxy rescans automatically when sign-in completes.
- **Dual ACP v2 & v1 Support:** Automatically negotiates ACP v2 and falls back to ACP v1 for v1-only agents without spending tokens during readiness scans.
- **BASIC vs. PRO+ Engine Selection:** BASIC uses 1 active platform (switchable between sprints); PRO and higher run all connected engines simultaneously.
- **Quota Probes & Vacation Oasis:** Exposed provider rate-limit windows power RPG-style vitality bars; developers automatically rest in the **Vacation Oasis** when quota ceilings are reached. For Claude Code limits, check `/usage` inside Claude Code.

---

## 5. Team Catalog & Developer Builder

- **Role-Based Developers:** Build virtual teammates across Scrum Master, Architect, Backend, Frontend, Full-Stack, QA, DevOps, and Security roles with custom 2D avatars, desks, skill tiers, and persona instructions.
- **Broken-Model Recovery (All Tiers):** Auto-managed developers adopt suitable discovered models and heal automatically if a model deprecates or an agent is removed.
- **Team Catalog & Templates:** Organize reusable stack teams from templates (*C++ Native*, *C# / .NET*, *Web Frontend*, *Python & Data*, *DevOps & Platform*), clone existing teams, or start blank. Gap warnings flag missing builders, single-builder peer-review gaps, missing QA, or uncovered stack tags.
- **Stack Recommendations & Roster Snapshots:** During Sprint Planning, VibeGalaxy scans epic repositories, goals, and vision text to mark the best-matching team **★ recommended**. Once coding begins, the sprint locks a roster snapshot until the next sprint (use **Reassign** on the Board for mid-sprint handoffs).
- **Tier Caps & Bench Preservation:** **BASIC** includes 1 team (`Core Team`) with up to **4 active members (Scrum Master counted)**. Extra developer profiles remain safely preserved on your studio bench. **PRO+**, **Ultra**, and **Commercial** unlock unlimited teams and members.
- **Ultra Model & Style Controls:** On **Ultra** and **Commercial**, customize skill-tier model mappings, pin specific agents/models/effort levels, run repository **Code Fingerprinting**, and use **Rebalance Auto Brains**.

---

## 6. Ceremonies, Cadence, Sleep & Guardrails

- **Virtual Office & Ceremonies:** Watch live coding, teammate consultation arcs, **Sprint Planning**, **Daily Stand-up**, and **Sprint Review** with locally saved, exportable transcripts.
- **Sprint Cadence:** **BASIC** uses a fixed `1h × 4` virtual-day cadence (`End Sprint Early` is always available). **PRO+** unlocks custom day lengths (`1–8h`), sprint lengths (`1–48h`), and **Scheduled Sleep Windows**.
- **OS Auto-Sleep & Wake-Lock (Free on All Tiers):** Prevents accidental sleep while coding and pauses/restores sprints cleanly when your machine suspends or wakes.
- **Git Worktree Isolation & Remote-Push Seclusion:** Every developer works on an isolated branch and worktree under `workspaces/`. Remote pushes by agents are blocked by default.
- **Virtual PR Peer Review & Launch Live Demo:** Completed tasks open peer-reviewed local Virtual PRs with side-by-side diffs. Click **Launch Live Demo** during Sprint Review to preview peer-approved changes before accepting — VibeGalaxy auto-detects C++ CMake/MSBuild apps (building automatically in the isolated folder when needed), Windows .NET apps, single runnable .NET projects, document previews, and root npm `start`/`dev` scripts (or lets you enter a custom start command).
- **Sandbox Guardrails:** Agent file tools can never edit inside `.git`, shell commands outside allowlists require approval, and VibeGalaxy never grants permanent "allow always" approvals that bypass studio policy.

---

## 7. Recovering a Stalled Sprint

1. Open **Board** to inspect tasks, owners, statuses, and branches.
2. Click **Reassign** on an unfinished task to hand it to an available developer (committed work moves to a new branch; uncommitted changes remain in the original workspace until committed).
3. Wait for or pause any running task before handoff, and resolve pending access blockers.
4. In **Ceremonies → Desk Chat**, click **SM Check-In** to report board status and dispatch eligible active-sprint tasks.

---

## 8. VibeGalaxy CLI Summary (`vibeglxy` / `vibegalaxy`)

Use the interactive terminal studio alongside or instead of the desktop GUI — ideal for SSH, tmux, and headless servers. See the full command reference in **[cli.html](cli.html)**.

- **TUI Navigation:** `Shift+Tab` cycles ceremony modes (`Planning` → `Standup` → `Review` → `Check-In`); `Alt+1`–`Alt+6` or `F1`–`F6` switch tabs (`Ceremony`, `Team`, `Engines`, `Epics`, `PRs & Demos`, `Board`); `/` opens slash-command autocomplete; `@` opens the teammate mention picker on the Ceremony tab.
- **Common Subcommands:** `vibeglxy status`, `vibeglxy team list|add`, `vibeglxy engines list|rescan|select <id>`, `vibeglxy epics list|add <title>`, `vibeglxy prs list`, `vibeglxy blockers list`, `vibeglxy demos list`, `vibeglxy demo run <#>`, `vibeglxy checkin`, `vibeglxy update`, `vibeglxy license status|activate <license-key-or-file>|refresh|deactivate`.

---

## 9. Pricing, Tiers & Licensing

One `VGX-...` license key unlocks both **VibeGalaxy Studio (GUI)** and **VibeGalaxy CLI** with a **30-day offline grace window**. Paid personal licenses cover up to **3 personal machines** (for personal projects, hobbyists, students, open source, and solo/micro-indie builders with **fewer than 5 employees/developers AND under $1M ARR**). Commercial seats are required for organizations and teams above those thresholds.

| Capability | BASIC (Free) | PRO ($5.99/mo · $59/yr) | Ultra ($12.99/mo · $129/yr) | Commercial ($24.99/seat/mo · $249/seat/yr) |
| :--- | :--- | :--- | :--- | :--- |
| **Usage Scope** | Personal / micro-indie | Personal (up to 3 machines) | Personal (up to 3 machines) | Commercial & orgs (transferable seats) |
| **Active AI CLI Engines** | 1 active (switch between sprints) | All available simultaneously | All available simultaneously | All available simultaneously |
| **Teams & Active Members** | 1 team (`Core Team`), up to 4 active (SM counted) | Unlimited | Unlimited | Unlimited |
| **Sprint Cadence** | Fixed `1h × 4` virtual days | Custom (`1–8h` days, `1–48h` sprints) | Custom | Custom |
| **Scheduled Sleep Windows** | — (OS Auto-Sleep included) | Included | Included | Included |
| **Model Tuning, Pins & Fingerprinting** | — (broken-model recovery included) | — (broken-model recovery included) | Included | Included |
| **External Integrations** | — | — | Included (*Coming soon*) | Included |
| **B2B Billing & Governance** | — | — | — | VAT/Tax ID invoices, PO/Net-terms, billing-owner email verification, replacement keys |
| **Support Queue** | Docs & self-service | Standard Email (3–5 business days) | **Priority Support (1–2 business days)** | **Business Priority (next business day / ≤1 business day)** |

Manage subscriptions, invoices, machine activations, and replacement keys at [www.honeadevwrx.com/manage](https://www.honeadevwrx.com/manage). Paid subscriptions include a **14-day refund window** ([www.honeadevwrx.com/refunds](https://www.honeadevwrx.com/refunds)).

For support, contact `support@honeadevwrx.com`.
