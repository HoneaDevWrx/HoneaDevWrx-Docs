# Neural Studio — End-User Guide

Welcome to **Neural Studio** from **HoneaDevWrx** — your local-first AI workstation, lightweight **Neural Chat** client, and interactive CLI agent for Windows 10/11 and Linux. Start in plain-English **Standard Mode** (task-first model selection, 1-click helpers, offline chat, and task training with zero canvas overhead) or flip the **Advanced Lab** toggle (`--mode advanced`) inside the same process for the 5-level specialist workbench — no Python setup required, Air-Gap ON by default, and we never collect your code, prompts, or project files.

> **New to local AI terms?** See [Plain-Language Glossary](../glossary.html). **What changed recently?** See [changelog.html](changelog.html). **Medical / policy presets** are strictly for private document review & drafting assistance — *not medical diagnosis or clinical advice*.

---

## 1. Installing Neural Studio (Online & Offline Installers)

Download the Windows `.exe` or Linux `.run` installer from HoneaDevWrx:
- **Offline Installer:** Bundles all components locally for air-gapped or low-bandwidth workstations (`NeuralStudio-Setup-<version>-win-x64.exe` / `NeuralStudio-Setup-<version>-linux-x64.run`).
- **Online Installer:** Smaller bootstrap installer that downloads only the components you select (`NeuralStudio-Online-Setup-<version>-win-x64.exe` / `NeuralStudio-Online-Setup-<version>-linux-x64.run`).

### Selectable Components

| Component | Default | Required | Description |
| :--- | :---: | :---: | :--- |
| **Core Engine (`core-engine`)** | ON | Yes | Local inference engine with CPU acceleration and runtime schemas. |
| **Desktop Workbench (`studio-gui`)** | ON | No | Visual workbench, Model Hub downloader, and 5-level live canvas. |
| **Neural CLI Agent (`cli-agent`)** | ON | No | Interactive terminal TUI (`neural` / `nstudio`), subcommands, 14 sandboxed tools, and VibeGalaxy ACP bridge. |
| **Neural Chat (`chat-gui`)** | OFF | No | Standalone lightweight chat desktop app (`NeuralChat` / `neural-chat`) with model picker, saved Model Team selector, `@file`/`@folder` mentions, MCP tools, BYOK Vault, and CLI agent status — no full workbench required. |
| **NVIDIA CUDA Backend (`cuda-backend`)** | ON | No | Hardware acceleration for NVIDIA GPUs (optional in CUDA-enabled builds). Uncheck for smaller CPU-only installs. |
| **Vulkan Backend (`vulkan-backend`)** | ON | No | Cross-vendor AMD/Intel/NVIDIA Vulkan GPU acceleration enabled by default in release builds. |
| **Plugin SDK & Samples (`native-sdk-samples`)** | OFF | No | Plugin SDK headers and samples for custom tool and trainer plugins. |

### Shared Local Data Directory
Model weights are **never** bundled in the installer so updates stay lightweight. Both Desktop and CLI share:
- **Windows:** `%LOCALAPPDATA%\NeuralStudio` (`models\`, workspace database, `license.json`)
- **Linux:** `$XDG_DATA_HOME/NeuralStudio` (default `~/.local/share/NeuralStudio`)

### Terminal Component Selection & Silent Install / Uninstall (Windows)
```powershell
# Inspect all available components
.\NeuralStudio-Setup-<version>-win-x64.exe --list-components | Out-String

# Interactive terminal component-selection menu (no GUI)
.\NeuralStudio-Setup-<version>-win-x64.exe --headless --no-launch

# Silent CLI + Core Engine only (tokens: all | default | minimal | none | id1,id2)
.\NeuralStudio-Setup-<version>-win-x64.exe --silent --components core-engine,cli-agent --no-launch --no-add-to-path --dir "C:\Apps\NeuralStudio"

# Silent default install
.\NeuralStudio-Setup-<version>-win-x64.exe --silent --no-launch --no-add-to-path --dir "C:\Apps\NeuralStudio"

# Open Maintenance Tool to check for updates or add/remove components
# (Also available via Windows Settings -> Apps -> Modify or the Start Menu shortcut)
"C:\Apps\NeuralStudio\uninstall.exe" --maintenance

# Silent uninstall (preserves downloaded models)
"C:\Apps\NeuralStudio\uninstall.exe" --silent
```

### Linux `.run` Install & Uninstall
```bash
chmod +x NeuralStudio-Setup-<version>-linux-x64.run

# Launch interactive installer
./NeuralStudio-Setup-<version>-linux-x64.run

# Inspect components or install CLI + Core Engine silently
./NeuralStudio-Setup-<version>-linux-x64.run --list-components
./NeuralStudio-Setup-<version>-linux-x64.run --headless --no-launch
./NeuralStudio-Setup-<version>-linux-x64.run --silent --components core-engine,cli-agent --no-launch

# Open Maintenance Tool (updates, add/remove components, or uninstall)
./uninstall --maintenance

# Silent uninstall (preserves downloaded models)
./uninstall --silent
```
Unknown component IDs exit with code `2`. Under WSL2, keep models on native Linux storage (such as `~/models`) for best performance.

---

## 2. Downloading, Importing & Running Your First Model (Basic — Free)

1. Open **Neural Studio** (opens in **Standard Mode** with **Air-Gap ON**) → click **Model Hub** (or use the guided **`✦ Starter Setup`** wizard / `neural setup`).
2. Keep **✓ Fits My PC Only** enabled to see friendly GB sizes and disk-space tips — **already use Ollama or LM Studio?** Click **`↻ Scan Ollama / LM Studio`** (or run `neural import-scan --apply` / `/import-scan` / `neural setup --goal import --yes`) to register existing `.gguf` files **zero-copy**.
3. Open **Orchestration → Quick-Add Helpers (1-Click)** to add starter helpers (smart router, `agy`, Coding Helper, Business Ops Helper, or Medical & Policy Document Review — *non-diagnostic document review only*).
4. In chat, test offline with **Air-Gap ON**, cycle the **Permissions** pill, and try **`↶ Undo`** after any edit. Toggle **`⚗ Advanced Lab`** anytime to switch into the 5-level workbench without reloading your model.
5. Or browse the curated catalog (e.g., `SmolLM2-360M-Instruct-Q8_0`, `nomic-embed-text-v1.5`, `OLMoE-1B-7B`) or search Hugging Face for any `.gguf` repository. Across Studio, Neural Chat, and CLI, multi-part split GGUF shards (`-00001-of-0000N`) are grouped automatically into one model entry with combined file size, hardware-fit ranking, companion `mmproj`/`imatrix` indicators, per-part download progress, shard reuse, SHA-256 verification, and combined shard sizes in `import-scan`.
6. Check the hardware fit badge (`FullGpu`, `HybridGpuRam`, `CompressRecommended`, `CpuOnly`) and click **Download** (resumable). If a model is slightly too large for your GPU, Basic includes **1-click standard GPU-fit compression (`Q4_K_M` / `Q3_K_M`)**.
7. Click **Load** on any installed model (choose a preset: `AutoTune`, `MaxSpeed`, `LowVram`, or `Benchmark`).
8. Return to **Chat** (in **Standard Mode**), type a prompt (attach up to **5 individual documents** free in Basic), and start working offline. Toggle **Advanced Lab** anytime to watch live layer activations stream in the visual workbench with KV Prefix Caching enabled. Basic also includes a **single-model loopback OpenAI-compatible API** on `127.0.0.1:11435` (`/health`, `/v1/models`, `/v1/chat/completions`) for VS Code, Cursor, Continue, or LangChain.

> **Quick Links:** [Downloads](https://www.honeadevwrx.com/downloads#neuralstudio) · [Pricing & Plans](https://www.honeadevwrx.com/pricing?category=agentic-ai) · [Manage License](https://www.honeadevwrx.com/manage/)

From the CLI:
```bash
neural setup
neural catalog
neural search owner/repo
neural pull owner/repo model
neural pull smollm2-360m-q8
neural run smollm2-360m-q8 --prompt "Explain RAII in C++."
```

---

## 3. Exploring the 5-Level Visual Graph Workbench (L0–L4)

- **L0 Orchestration DAG:** Visual router, parallel specialist workers, tool slots, and Arbiter synthesis. Toggle **Wire DAG** *(Pro)* to tap-to-wire custom edges and drag nodes — layouts persist per model.
- **L1 Macro Model:** Embedding bar, transformer blocks with VRAM/RAM tier tags, live energy bars, saved region overlays, and **Lasso** layer selection *(Ultimate)*.
- **L2 Block Internals:** RMSNorm / Q / K / V / O attention energies plus Dense FFN or interactive **8-expert / 64-expert MoE routing grids**.
- **L3 Tensor Heatmap:** Live Attention spectrogram, Imatrix Sensitivity heatmap *(Ultimate)*, and dequantized Weight Histograms *(Ultimate)*.
- **L4 Model Lineage Tree:** Parent→child derivation tree showing quantized children, carved MoEs, baked models, and dashed violet LoRA adapter pills. Double-click a model to load or a LoRA pill to hot-swap *(Ultimate, demo preview available)*.
- Toggle **FPS ON/OFF** to inspect real-time FPS, frame ms, render ms, telemetry rate, and KV Cache hit rate.

---

## 4. Safety, Air-Gap & Built-In Tools

- **Air-Gap Local-Only Lock (ON by default):** Blocks all outbound HTTP requests, `web_fetch`/`web_search`, HTTP MCP servers, external CLI agent bridges, and BYOK cloud API specialists.
- **3-Tier Sandbox Policy:**
  - **Tier 1 (Auto):** Read-only workspace inspection (`fs_list`, `fs_read`, `code_search`, `git_status`, `git_diff`, `sys_info`, `clipboard_read`).
  - **Tier 2 (Approval):** Workspace and clipboard mutations (`fs_write`, `fs_patch`, `clipboard_write`).
  - **Tier 3 (Approval + Privileged / Network):** External execution and SSRF-guarded network tools (`shell_exec`, `desktop_open`, `web_fetch`, `web_search`; web tools are blocked when Air-Gap is ON).

---

## 5. Pro Workflows

- **Cloud & CLI Agent Bridges:** Connect optional BYOK keys (OpenAI, Gemini, Anthropic, or custom OpenAI-compatible endpoints) stored in your OS credential vault (**Studio → Orchestration**, **Neural Chat → Settings**, `/vault`, or `neural vault`), or delegate to local CLI agents (`agy`, `claude`, `codex`, `copilot`, `gemini` — Windows `.cmd`/`.bat` shims supported, full prompt piped via stdin). Requires **Pro / Ultimate** and **Air-Gap OFF**.
- **Hybrid Router & Parallel DAG:** Load `nomic-embed-text-v1.5` as Stage-1 semantic router, switch console mode to **Parallel DAG** (or pick a saved Model Team in **Neural Studio**, **Neural Chat**, or `/team` in CLI), and dispatch local, GPU+CPU heterogeneous, BYOK cloud, and CLI agent specialists simultaneously with contradiction checking.
- **Compaction Workbench:** Basic covers **1-click standard GPU-fit compression (`Q4_K_M` / `Q3_K_M`)**; **Pro** unlocks **Advanced Compression** — hybrid CPU+GPU `imatrix` calibration, Block-Influence (`BI`) layer pruning candidates, **26 presets** including ultra-low-bit `IQ4_XS` / `IQ3_XS` / `IQ2_XXS` / `TQ*` / `IQ1_*` with mixed-precision overrides and target BPW/size, perplexity benchmarking (`bench-ppl`), and `.safetensors`→`.gguf` conversion (`import-safetensors`) with no Python installation required.
- **Unlimited Multi-Folder Ingestion & Persistent Local RAG:** Ingest full directories of `.md`, `.txt`, source code, `.jsonl`, `.html`, `.csv`, `.tsv`, `.docx`, and `.pdf` into persistent Knowledge Bases powered by a fast local vector search index (`.nshnsw`), and run `neural run --rag`. (Basic includes up to **5 single-file chat attachments**.)
- **MCP Server, Parallel DAG Endpoint & Custom Tool Plugins:** Extend the loopback `127.0.0.1:11435` server (single-model OpenAI-compatible API is free in Basic) with **`/mcp`**, the **`neural-dag-parallel`** virtual model, external MCP servers (`stdio`/`http`), and **custom tool plugins** (`.dll`/`.so`).

### Connecting External MCP Servers & Local Agent Skills

- **Persistent `mcp.json` & Zero-Plaintext Secrets:** Saved MCP servers live in `mcp.json` inside your shared Neural Studio data directory and auto-connect at startup (and when Air-Gap is toggled OFF) on **Pro** or **Ultimate**. Sensitive env vars, HTTP headers (like `Authorization` or `X-API-Key`), and `--api-key=` / `--token=` flags are automatically stored in your OS-protected `SecretVault` and referenced via `${vault:...}`. Empty env values and `${env:VAR}` resolve automatically from `SecretVault`, process environment, or workspace `.env.local` / `.env` files.
- **Scan & Import Existing MCP Configs:** Click **Scan & Import MCPs** in Desktop **Tooling** / **Neural Chat → Settings**, or run `neural mcp import-scan --apply` / `/mcp import-scan` (or `neural mcp import <file>`) to pull servers from existing local MCP client configs (`mcpServers` or VS Code `servers` format).
- **CLI Commands:** `/mcp add <name> <cmd|url> [args...] [--env K=V] [--header "K: V"]`, `/mcp connect`, `/mcp disconnect <name>`, `/mcp remove <name>`, `/mcp import <file>`, `/mcp import-scan`, and `/skills` (shell equivalents via `neural mcp ...` and `neural skills ...`).
- **Windows Shims & Streamable HTTP:** Windows resolves `.exe`, `.cmd`, `.bat`, and `.com` shims natively (e.g., `npx` runs directly inside a Job Object with clean teardown). HTTP MCP servers support custom headers, **Streamable HTTP SSE** (`text/event-stream`), and `Mcp-Session-Id` tracking. Remote endpoints require `https://` + SSRF validation; loopback `127.0.0.1` / `localhost` works once Air-Gap is off.
- **Tool Naming & Approvals:** Tools register as `mcp:<server>:<tool>`. `stdio` tools run at **Tier 2 (`WorkspaceMutating`)** and `http` tools run at **Tier 3 (`PrivilegedExternal`)**, with explicit approval and `/audit` logging.
- **Automatic Local Agent Skills (`SKILL.md`):** Works offline under Air-Gap across all plans. Local `SKILL.md` files under `<workspace>/.neuralstudio/skills`, `<workspace>/.agents/skills`, `<dataDir>/skills`, `~/.agents/skills`, and `~/.gemini/config/skills` are auto-discovered and injected when relevant (or via `@skill:<name>` / `/skills pin <name>`).
- **Hosting Neural Studio as an MCP Server:** Run `neural serve --port 11435 --token <secret>` (Pro+) to expose `http://127.0.0.1:11435/mcp` to external MCP clients.

---

## 6. Ultimate Workflows

- **Behavioral Probing & Auto-Labeling:** Run 6 built-in probe suites (`code`, `math`, `reasoning`, `syntax`, `tool_use`, `prose`) or custom probes, auto-label functional regions locally, and inspect dequantized layer weight histograms.
- **Live Circuit Manipulation:** Boost or hard-mask MoE experts, scale or ablate dense attention/FFN layers, and compute/apply Contrastive Activation Addition (CAA) steering vectors in real time without modifying model files on disk.
- **Physical MoE Expert Carving & Model Merging:** Stream-slice a 64-expert MoE down to 32 (or fewer) experts (`carve-moe`) to cut VRAM nearly in half, or merge compatible `.gguf` models with **SLERP**, **TIES**, or **DARE**.
- **LoRA & Healing LoRA Fine-Tuning:** Curate JSONL datasets from ingested docs/chat history, train multi-layer LoRA adapters (including Healing LoRA for carved MoEs), load **custom trainer plugins**, hot-swap `.lora.gguf` adapters, and bake them into standalone child `.gguf` models (`bake-lora`).

---

## 7. Commercial Organization Governance (`org-policy.json`)

IT administrators on **Commercial Basic**, **Commercial Pro**, or **Commercial Ultimate** plans can deploy a machine-wide `org-policy.json` file to enforce workstation policy across both Neural Studio Desktop and Neural CLI:

- **Windows:** `%ProgramData%\NeuralStudio\org-policy.json`
- **Linux:** `/etc/neuralstudio/org-policy.json`
- **Supported Controls:** Force Air-Gap local-only mode (`enforceAirgap`), disable BYOK cloud API connections (`disableCloudApis`), disable telemetry sampling (`disableTelemetry`), and restrict tool access to approved directories (`allowedWorkspaceRoots`).

---

## 8. Plans, Licensing & Offline Activation

One **HoneaDevWrx** license unlocks **both** Neural Studio Desktop and Neural CLI:

| Plan | Monthly | Annual (~2 mo free) | Scope |
| :--- | :--- | :--- | :--- |
| **Basic** | Free | Free | Personal |
| **Commercial Basic** | `$5.99 / seat / mo` | `$59 / seat / yr` | Commercial |
| **Pro** | `$5.99 / mo` | `$59 / yr` | Personal |
| **Commercial Pro** | `$11.99 / seat / mo` | `$119 / seat / yr` | Commercial |
| **Ultimate** | `$12.99 / mo` | `$129 / yr` | Personal |
| **Commercial Ultimate** | `$24.99 / seat / mo` | `$249 / seat / yr` | Commercial |

Activate inside **Plan: ... → License & Plan** in Studio, or run:
```bash
neural license status
neural license tiers
neural license features
neural license activate <license-key-or-file>
```
Personal plans cover individuals and micro-indie builders with **fewer than 5 employees/developers AND under $1M ARR** (up to **3 personal machines** on paid personal plans). Commercial plans support **1–200 seats** with **3 activations per seat**. **Support SLAs:** Basic is self-service docs; **Pro** and **Commercial Basic** receive Standard Email Support (**3–5 business days**); **Ultimate** and **Commercial Pro** receive **Priority Support (1–2 business days)**; **Commercial Ultimate** receives **Business Priority Support (next business day / ≤1 business day)**.

Licenses include a **30-day offline grace window** before reverting safely to Basic without deleting any local models, regions, datasets, or adapters. Paid plans carry a **14-day refund window** ([honeadevwrx.com/refunds](https://www.honeadevwrx.com/refunds)).

---

## 9. Which Model Should I Pick? (Measured Cheat Sheet)

Measured on an **RTX 4070 Ti (12 GiB VRAM, `Q8_0` KV cache, Flash Attention ON)**:

| If you want to… | Recommended Model | Speed & VRAM | Notes |
| :--- | :--- | :---: | :--- |
| Write code, SQL, strict JSON, or technical docs | **`Qwen2.5-Coder-7B-Q4_K_M`** | `60–80 tok/s` · `4.36 GiB` | Best all-around coding daily driver; `75%` KV cache reuse on multi-turn edits. |
| Chat, write emails/summaries, or run on 4–8 GiB GPUs | **`Llama-3.2-3B-Q4_K_M`** | `110–182 tok/s` · `1.88 GiB` | Fastest quality general/writing specialist; co-resides in VRAM alongside Qwen 7B. |
| Explore MoE routing, carving, or RAM offload | **`OLMoE-1B-7B-Q4_K_M`** | `180–210 tok/s` · `3.92 GiB` | Blazing fast 64-expert MoE; weaker on strict arithmetic/JSON. |
| Smoke-test setup or tiny hardware | **`SmolLM2-360M-Q4_K_M`** | `120–169 tok/s` · `258 MiB` | Test/edge model only; not recommended for real coding or analysis. |

> **Tip for Complex Programs:** Single-shot generation on 3B–7B models runs cleanly without repetition loops, but complex multi-function scripts can still contain subtle logic bugs. Use **iterative multi-turn chat**, `neural agent`, or **Build & Test** (`neural verify`) so tests run and verify the code, pair a **Coder → Reviewer** team, or step up to `qwen25-14b-q4` (`8.37 GiB`).

### No-GPU (CPU-Only) & Dynamic Layer/Expert Streaming Benchmarks

Measured with **GPU forced OFF** (no graphics card, `12` CPU threads, AVX2, `Q8_0` KV cache, `32`-token replies) using Neural Studio's native C++20 benchmark suite on **`AMD EPYC 7443P 24-Core / 48-Thread, 64 GB RAM, NVMe SSD`** (note: standard laptops run fewer cores and lower memory bandwidth, so expect proportionally lower speeds; read speeds below include Windows OS page-cache warmth on a 64 GB host):

| Model | File Size | Mode | Load Time | CPU Prefill | CPU Decode | RSS After Load | RSS After Gen | Warm KV Reuse |
| :--- | ---: | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **`SmolLM2-360M-Q4_K_M`** | `256.4 MB` | CPU-Only | `208 ms` | `438.1 tok/s` | **`70.3 tok/s`** | `431.9 MB` | `685.3 MB` | `42` toks (`130 ms` vs `567 ms`) |
| **`Llama-3.2-3B-Q4_K_M`** | `1,918.4 MB` | CPU-Only | `2,567 ms` | `136.2 tok/s` | **`18.6 tok/s`** | `3,171.2 MB` | `3,811.0 MB` | `45` toks (`478 ms` vs `2,096 ms`) |
| **`OLMoE-1B-7B-Q4_K_M` (MoE)** | `4,016.6 MB` | CPU-Only + Low-RAM | `382–1,656 ms` | `46.1 tok/s` | **`38.6 tok/s`** | **`534.7 MB`** | `4,314.0 MB` | `43` toks (`267 ms` vs `1,878 ms`) |
| **`Qwen2.5-Coder-7B-Q4_K_M`** | `4,460.4 MB` | CPU-Only + Low-RAM | `3,051 ms` | `40.6 tok/s` | **`9.4 tok/s`** | **`468.5 MB`** | `4,661.1 MB` | `43` toks (`1,056 ms` vs `4,589 ms`) |

**C++20 `StreamingWeightCache` Bounded-RAM Streaming Results** (zero-copy `ggml-cpu` quantized GEMV directly on 64-byte-aligned streamed bytes — no FP32 weight expansion):

| Model | Library / Resident Core | Cache Cap | Peak Cache | Cold Read | Warm Hit Rate (80/20) | Evictions (Cold / Warm) | Quantized GEMV |
| :--- | :---: | ---: | ---: | ---: | ---: | :---: | :---: |
| **`Qwen2.5-Coder-7B`** (`84` dense FFN tensors) | `3,293.1 MB` / `1,167.3 MB` | `512 MB` | **`503.8 MB`** | `3.01 GB/s` | **`85.1%`** (`3.13 GB/s`) | `72` / `25` | Verified (`8/8`) |
| **`OLMoE-1B-7B`** (`3,072` MoE expert slices; `256` sampled = `354 MB`) | `3,720.0 MB` / **`296.6 MB`** (`7.4%`) | `512 MB` | `354.0 MB` | `3.12 GB/s` | `100.0%`* | `0`* / `0`* | Verified (`8/8`) |
| **`OLMoE-1B-7B`** (`3,072` MoE expert slices; `256` sampled = `354 MB`) | `3,720.0 MB` / **`296.6 MB`** (`7.4%`) | `1,024 MB` | `354.0 MB` | `3.28 GB/s` | `100.0%`* | `0`* / `0`* | Verified (`8/8`) |

*\*In the `OLMoE-1B-7B` streaming microbenchmark, the 256-slice sample (`354 MB`) fit entirely inside the `512 MB` / `1,024 MB` cache caps (hence `0` evictions and `100%` warm hits).*

> **Sparse MoE vs. Dense Streaming Physics:** Turning off `use_extra_bufts` avoids upfront `CPU_REPACK` heap duplication (`468–535 MB` RSS right after load on 4 GB+ models!). Streaming from NVMe SSD is **most effective on Sparse MoE models** (like `OLMoE-1B-7B`, whose resident core is just `296.6 MB` — `7.4%` of the file — and where each token activates only a small slice of experts, giving `38.6 tok/s` on CPU-only, **`4.1×` faster** than dense 7B). **Dense models** must read ~100% of their weights for every token, so streaming a dense model much larger than RAM becomes SSD-bandwidth-bound quickly. Neural Studio's Hardware Fit Advisor therefore shows the **`SSD Streaming (MoE)`** badge only when a sparse MoE's dense core fits comfortably in memory.

---

## 10. Plain Language, Agent Parity, Specialty Tagging & Model Teams

- **Plain Language Default & "Use Advanced Language":** Every screen across **Neural Studio**, **Neural Chat**, and **Neural CLI** defaults to plain, friendly wording with contextual **`?`** help buttons (`neural explain` / `/explain`). Toggle **Use Advanced Language** (`Settings`, `/language advanced`, or `neural language advanced`) anytime to display technical ML terminology (`GGUF`, `VRAM`, `KV cache`, `LoRA`, `Imatrix`, `DAG`, `RAG`).
- **Copilot & Antigravity Agent Parity:**
  - **Project Custom Instructions (`/instructions` / `neural instructions`):** Offline auto-discovery of `~/.neuralstudio/instructions.md`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.neuralstudio/instructions.md`, and `.github/instructions/*.instructions.md` (`applyTo:` glob matching).
  - **Turn-Based File Edit Undo (`/undo` / `/rewind` / Neural Chat `↶ Undo Edit`):** Automatically snapshots workspace files before approved AI writes/patches (up to 30 checkpoints per session) so you can revert edits without Git.
  - **Tool Permission Presets (`/permissions balanced|auto-edit|strict` / `--approval-mode`):** Switch between `Balanced` (ask on edits and shell/web), `Auto-Edit` (auto-save workspace file edits while still asking for shell/web), and `Strict` (always ask per action).
  - **Mentions, Web & Export:** Use `@file` / `@folder` (paths containing spaces such as `@C:/My Reports/notes.md` are kept intact automatically without splitting on whitespace), `@git:diff`, `@git:staged`, `@git:log`, `@clipboard`, `@skill:<name>`, `/web <query>` & `/fetch <url>` (Tier-3 approval when Online), `/copy`, `/export [path.md]`, terminal bracketed paste, piped `stdin`, plus Neural Chat `/` command autocomplete, live session search, **↻ Regenerate**, and starter prompt chips.
- **Standard Mode vs. Advanced Lab Toggle:** Use **`✦ Standard Studio` / `⚗ Advanced Lab`** in the top bar to switch between the streamlined 4-tab layout (Standard Mode, default) and low-level graph, probing, compaction, and surgery controls (Advanced Lab) with zero model reload.
- **Specialty Tagging & `⚡ Probe`:** In **Model Hub**, each model card displays specialty pills (e.g., `Coding`, `General`, `Writing`, `Fast`, `MoE`). Click **`🏷 Tags`** to assign labels manually (`neural label <id>`) or **`⚡ Probe`** to measure real domain scores and `tok/s` automatically (`neural probe-label <id>`).
- **Stitching General + Coding Models Behind the Router *(Pro / Ultimate)*:**
  1. Download `qwen25-coder-7b-q4`, `llama32-3b-q4`, and `nomic-embed-v15-q8`.
  2. Tag `Qwen2.5-Coder-7B` as `Coding,ToolUse,Reasoning` and `Llama-3.2-3B` as `General,Writing,Chat`, then click **`→ Router`** on both.
  3. Load `Qwen2.5-Coder-7B` as primary and `nomic-embed-text-v1.5.Q8_0` as the CPU semantic router (`0` GPU VRAM).
  4. In **Auto** mode, coding prompts route to Qwen (`~78 tok/s`), writing/explanation prompts route to Llama-3.2-3B (`~182 tok/s`), and mixed prompts split into 2 optimally paired parallel branches combined by the Arbiter (`100%` single-domain routing accuracy at `~10 ms` plan latency in our tests).
- **Visual & Hybrid Model Teams *(Pro / Ultimate)*:** Drag model cards, add **`+ CLI Agent`** or **`+ Cloud`** nodes, and wire conditional edges right on the **Graph Workbench** canvas (use the node inspector to choose an installed CLI agent, cloud provider `openai`/`gemini`/`anthropic`/`custom`, model override, or endpoint URL). Save repeatable local or hybrid teams (e.g., `Qwen Coder → Antigravity CLI` or `Qwen Coder → Llama Reviewer`) and run them from **Studio**, the **Neural Chat** team dropdown, CLI (`/team <name>` with `/airgap off`), or `neural dag --team <team-id> --allow-cloud`. External CLI and BYOK cloud nodes remain blocked when Air-Gap is ON, on Basic plans, or when `org-policy.json` enforces Air-Gap / disables cloud APIs.
- **Low-VRAM Controls (`Free Idle VRAM`, `neural memory`, `neural fit`):**
  - Click **`Free Idle VRAM`** in Studio (or run `neural memory evict`) to unload idle pooled specialists immediately.
  - Run `neural memory` to inspect active VRAM/RAM pool slots and hit rates.
  - Run `neural fit <model-id> [--apply]` to inspect recommended GPU layers, KV cache type, and MoE selective RAM offload before loading.
- **Recommended Starter Setup (`✦ Starter Setup` / `neural setup`):** First-time launches automatically offer plain-English goals (**Fast Everyday Chat**, **Coding Helper**, **Best Quality for Your PC**, or **Dual-Model Team**) tailored to your detected GPU and RAM — no `.gguf` quantization guesswork required. Re-open it anytime from **Model Hub → `✦ Starter Setup`**, `/setup`, or `neural setup`.
- **Build & Test Validation Loops (`Build & Test` / `neural verify` / `/verify`):** Switch the chat mode button to **`Build & Test`** (or run `neural verify --prompt "..." --file app.py`) to wrap code generation in an automatic **write → run tests → diagnose → fix** loop (UTF-8 without BOM, line-numbered error context, stuck-echo protection).
- **Oversized Model Compression Payoff (Measured, RTX 4070 Ti `12 GiB` VRAM):** Compressing an oversized `14.62 GiB` `Qwen2.5-Coder-14B-Q8_0` model inside Neural Studio dropped decode spillover from `4.2 tok/s` to:
  - **`IQ4_XS` (`7.56 GiB`, `-48.3%`)**: **`42.6 tok/s` (`10.1×`)**, **`+0.003` held-out ΔPPL** (`3.601 → 3.604`).
  - **`IQ3_XS` (`5.94 GiB`, `-59.3%`)**: **`48.2 tok/s` (`11.5×`)**, `+0.132` held-out ΔPPL (`3.733`), fits `8–10 GiB` GPUs.
  - **`IQ2_XXS` (`4.02 GiB`, `-72.5%`)**: **`60.9 tok/s` (`14.5×`)**, `+0.923` held-out ΔPPL (`4.524`), fits `6–8 GiB` GPUs.
- **Large 40B–80B Models on `12 GiB` VRAM + `64 GiB` RAM:** `Llama-3.3-Nemotron-Super-49B-IQ2_XXS` (`12.72 GiB`, `3.9 tok/s`) and `Llama-3.3-70B-IQ2_XXS` (`17.79 GiB`, `2.7 tok/s`) run cleanly in hybrid mode, while sparse MoE **`Qwen3-Next-80B-A3B-UD-IQ2_XXS`** (`24.41 GiB`, 512 experts / 10 active) hits **`10.4 tok/s` avg (`16.5 tok/s` peak)** with GPU attention + CPU expert RAM offload.
- **Laptop & Microsoft Surface Laptop Guidance:** Windows releases currently ship `win-x64` (optional CUDA; no native `win-arm64` build yet). **`8 GiB` laptops:** `1B–3B` `Q4_K_M`. **`16 GiB` x64 / Intel Surface Laptop:** `3B–7B` `Q4_K_M` (stretch `14B` `IQ2_XXS`/`IQ3_XS`). **`32–64 GiB` x64 / Intel Surface Laptop:** `14B` `Q4_K_M`/`IQ4_XS` (and `80B-A3B` `IQ2_XXS` on `64 GiB`). **Snapdragon Surface Laptop 7 (ARM64 Copilot+ PC):** runs `win-x64` under Prism emulation (~2–3× slower, no Adreno GPU yet) — stick to `1B–3B` `Q4_K_M` until native `win-arm64` builds ship.

---

## 11. Connecting & Using with VibeGalaxy

Neural Studio integrates with **VibeGalaxy** in three complementary ways — local-first, with zero plaintext secrets:

### A. ACP v2 / v1 Coding Agent (`neural acp --agent`) — Recommended
Launch `neural acp --agent` (standalone ACP on **Basic**; VibeGalaxy Team MCP collaboration on **Pro+** with Air-Gap OFF) as a newline-delimited JSON-RPC 2.0 bridge over `stdin`/`stdout` (UTF-8 BOM tolerant; diagnostics stay strictly on `stderr`). Negotiates **ACP v2** by default with automatic **ACP v1** fallback per connection:

- **Automatic Discovery:** VibeGalaxy automatically detects `neural` from `NEURAL_CLI_PATH`, `PATH`, or standard PackWrx install paths when you click **Rescan System**. No provider sign-in is required (`auth/status` returns `not_required`), and discovery previews installed chat models via read-only `session/options` without loading weights.
- **Supported Methods:** `initialize`, `auth/status`, `session/options`, `session/new` (sets workspace `cwd` + `additionalDirectories` and connects `vibegalaxy_team` MCP on **Pro+** with Air-Gap OFF via `"defaultAirgap": false` in `<install-dir>/install-profile.json`, e.g., `%LOCALAPPDATA%\Programs\NeuralStudio\install-profile.json`), `session/set_config_option` / `session/set_model`, `session/list`, `session/resume`, `session/close` (called cleanly by VibeGalaxy on session teardown), `session/delete`, `session/prompt` (supports `text`, `resource`, and `resource_link` blocks, project instructions, streaming `state_update` / `usage_update`, and real `oldText`/`newText` diff previews), and `session/cancel`.
- **Local-Only Security Guarantee:** `session/prompt` always runs with `allowCloud: false` — it never decrypts or forwards `SecretVault` BYOK cloud keys over ACP.

Quick smoke test (PowerShell / Bash):
```powershell
'{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":2}}' | neural acp --agent
```

### B. Loopback OpenAI-Compatible API & MCP Server (`neural serve`)
Run `neural serve --port 11435 [--token <secret>]` to expose Neural Studio on `http://127.0.0.1:11435`:

- **Basic (Free):** `GET /health`, `GET /v1/models`, and `POST /v1/chat/completions` for the active local model.
- **Pro / Ultimate:** Adds the **`neural-dag-parallel`** virtual model (non-streaming only) and **`POST /mcp`** JSON-RPC 2.0 endpoint (external `/mcp` calls never inherit interactive session approvals).

### C. Shared Local CLI Agents in Hybrid Model Teams *(Pro / Ultimate, Air-Gap OFF)*
When VibeGalaxy and Neural Studio are installed on the same machine, both can use the same local CLI agents (`agy`, `claude`, `codex`, `copilot`, and `gemini`). Add CLI agent nodes alongside local `.gguf` models inside **Neural Studio → Graph Workbench**, save a hybrid Model Team, and invoke it from **Studio**, **Neural Chat**, or CLI (`/team <name>` or `neural dag --team <team-id> --allow-cloud`).

---

For support, contact `support@honeadevwrx.com`.
