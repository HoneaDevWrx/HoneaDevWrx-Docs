# Neural Studio — End-User Guide (`2026.12.19-1`)

Welcome to **Neural Studio** from **HoneaDevWrx** — your local-first AI model workbench and interactive CLI agent for Windows 10/11 and Linux. Run open-source GGUF models on your own GPU and CPU with zero telemetry, zero Python setup, and Air-Gap protection enabled by default.

---

## 1. Installing Neural Studio (PackWrx Online & Offline Installers)

Download the Windows `.exe` or Linux `.run` PackWrx installer from HoneaDevWrx (releases use CalVer `YYYY.MM.DD-build`):
- **Offline Installer** (`NeuralStudio-Setup-2026.12.19-1-win-x64.exe`): Bundles all components locally for air-gapped or low-bandwidth workstations.
- **Online Installer** (`NeuralStudio-Online-Setup-2026.12.19-1-win-x64.exe`): Smaller bootstrap installer that downloads only the components you select.

### Selectable Components

| Component | Default | Required | Description |
| :--- | :---: | :---: | :--- |
| **Core Engine (`neural-engine` + CPU SIMD)** | ON | Yes | Pure C++20 inference daemon with dynamic CPU backend and protocol schemas. |
| **Model Management & Neural Studio Desktop** | ON | No | `.NET 10 MAUI` visual workbench, Model Hub downloader, and 5-level SkiaSharp canvas. |
| **Neural CLI Agent (`neural` / `nstudio`)** | ON | No | Interactive terminal TUI, subcommands, 14 sandboxed tools, and VibeGalaxy ACP bridge. |
| **NVIDIA CUDA GPU Backend (`ggml-cuda`)** | ON | No | Hardware acceleration for NVIDIA GPUs. Uncheck for smaller CPU-only installs. |
| **Cross-Vendor Vulkan GPU Backend (`ggml-vulkan`)** | OFF | No | Optional Vulkan GPU acceleration when included in the release build. |
| **Plugin SDK & Reference C-ABI Samples** | OFF | No | C headers and reference tool/trainer plugins for developers. |

### Shared Local Data Directory
Model weights are **never** bundled in the installer so updates stay lightweight. Both Desktop and CLI share:
- **Windows:** `%LOCALAPPDATA%\NeuralStudio` (`models\`, `neuralstudio.db`, `license.json`)
- **Linux:** `$XDG_DATA_HOME/NeuralStudio` (default `~/.local/share/NeuralStudio`)

### Terminal Component Selection & Silent Install / Uninstall (Windows)
```powershell
# Inspect all available components
.\NeuralStudio-Setup-2026.12.19-1-win-x64.exe --list-components | Out-String

# Interactive terminal component-selection menu (no GUI)
.\NeuralStudio-Setup-2026.12.19-1-win-x64.exe --headless --no-launch

# Silent CLI + Core Engine only (tokens: all | default | minimal | none | id1,id2)
.\NeuralStudio-Setup-2026.12.19-1-win-x64.exe --silent --components core-engine,cli-agent --no-launch --no-add-to-path --dir "C:\Apps\NeuralStudio"

# Silent default install
.\NeuralStudio-Setup-2026.12.19-1-win-x64.exe --silent --no-launch --no-add-to-path --dir "C:\Apps\NeuralStudio"

# Silent uninstall
"C:\Apps\NeuralStudio\uninstall.exe" --silent
```
Unknown component IDs exit with code `2`.

---

## 2. Downloading & Running Your First Model (Basic — Free)

1. Open **Neural Studio** → click **Model Hub**.
2. Browse the curated catalog (e.g., `SmolLM2-360M-Instruct-Q8_0`, `nomic-embed-text-v1.5`, `OLMoE-1B-7B`) or search Hugging Face for any GGUF repository.
3. Check the **Hardware Fit Advisor** badge (`FullGpu`, `HybridGpuRam`, `CompressRecommended`, `CpuOnly`) and click **Download**. Downloads resume automatically and verify SHA-256 checksums.
4. Click **Load** on any installed model (choose a preset: `AutoTune`, `MaxSpeed`, `LowVram`, or `Benchmark`).
5. Return to **Graph Workbench**, type a prompt at the bottom console, and watch live activations stream at 60 FPS with KV Prefix Caching enabled.

From the CLI:
```bash
neural catalog
neural pull smollm2-360m-q8
neural run smollm2-360m-q8 --prompt "Explain RAII in C++."
```

---

## 3. Exploring the 5-Level Visual Graph Workbench

- **L0 Orchestration DAG:** Visual router, parallel specialist workers, tool slots, and Arbiter synthesis. Toggle **Wire DAG** *(Pro)* to tap-to-wire custom edges and drag nodes — layouts persist per model in SQLite.
- **L1 Macro Model:** Embedding bar, transformer blocks with VRAM/RAM tier tags, live energy bars, saved region overlays, and **Lasso** layer selection *(Ultimate)*.
- **L2 Block Internals:** RMSNorm / Q / K / V / O attention energies plus Dense FFN or interactive **8-expert / 64-expert MoE routing grids**.
- **L3 Tensor Heatmap:** Live Attention spectrogram, Imatrix Sensitivity heatmap *(Ultimate)*, and dequantized Weight Histograms *(Ultimate)*.
- **L4 Model Lineage Tree:** Parent→child derivation tree showing quantized children, carved MoEs, baked models, and dashed violet LoRA adapter pills. Double-click a model to load or a LoRA pill to hot-swap *(Ultimate, demo preview available)*.
- Toggle **FPS ON/OFF** to inspect real-time FPS, frame ms, Skia render ms, `SHM seq/s`, and KV Cache hit rate.

---

## 4. Safety, Air-Gap & Built-In Tools

- **Air-Gap Local-Only Lock (ON by default):** Blocks all outbound HTTP requests, `web_fetch`/`web_search`, and BYOK cloud API specialists.
- **3-Tier Sandbox Policy:**
  - **Tier 1 (Auto):** Read-only workspace inspection (`fs_list`, `fs_read`, `code_search`, `git_status`, `git_diff`, `sys_info`, `clipboard_read`).
  - **Tier 2 (Approval):** Workspace and clipboard mutations (`fs_write`, `fs_patch`, `clipboard_write`).
  - **Tier 3 (Approval + Privileged / Network):** External execution and SSRF-guarded network tools (`shell_exec`, `desktop_open`, `web_fetch`, `web_search`; web tools are blocked when Air-Gap is ON).

---

## 5. Pro Workflows

- **Cloud & CLI Agent Bridges:** Connect optional BYOK keys (Gemini, OpenAI, Anthropic) stored in the OS vault or delegate to local CLIs (`agy`, `claude`, `codex`, `copilot`, `gemini`).
- **Hybrid Router & Parallel DAG:** Load `nomic-embed-text-v1.5` as Stage-1 semantic router, switch bottom console mode to **Parallel DAG**, and dispatch multiple local/remote specialists simultaneously with contradiction checking and GPU+CPU heterogeneous workers.
- **Compaction Workbench:** Calibrate `imatrix`, compute Block-Influence (`BI`) layer pruning candidates, run mixed-precision `IQ4_XS` / `IQ3_S` quantization with target BPW/size, benchmark perplexity (`bench-ppl`), and convert Hugging Face Safetensors directories directly to GGUF (`import-safetensors`) with zero Python.
- **Local Document Ingestion & HNSW RAG:** Ingest `.md`, `.txt`, source code, `.jsonl`, `.html`, `.csv`, `.tsv`, `.docx`, and `.pdf` into the local HNSW cosine index, then toggle **RAG ON** in Studio or pass `--rag` to `neural run`.
- **Local API Server, MCP & Tool Plugins:** Start a loopback `127.0.0.1:11435` OpenAI-compatible + `/mcp` HTTP server (optional Bearer token), connect external MCP servers (`stdio`/`http`), and load native C-ABI tool plugins (`.dll`/`.so`).

---

## 6. Ultimate Workflows

- **Behavioral Probing & Auto-Labeling:** Run 6 built-in probe suites (`code`, `math`, `reasoning`, `syntax`, `tool_use`, `prose`) or custom probes, auto-label functional regions into SQLite, and inspect dequantized layer weight histograms.
- **Live Circuit Manipulation:** Boost or hard-mask MoE experts, scale or ablate dense attention/FFN layers, and compute/apply Contrastive Activation Addition (CAA) steering vectors in real time without modifying model files on disk.
- **Physical MoE Expert Carving & Model Merging:** Stream-slice a 64-expert MoE down to 32 (or fewer) experts in raw quantized bytes (`carve-moe`) to cut VRAM nearly in half, or merge compatible GGUFs with **SLERP**, **TIES**, or **DARE**.
- **Native `ggml` LoRA & Healing LoRA Fine-Tuning:** Curate JSONL datasets from ingested docs/chat history, train multi-layer backprop LoRA adapters (including Healing LoRA for carved MoEs with frozen residual injection), load external C-ABI trainer plugins, hot-swap `.lora.gguf` adapters, and bake them into standalone child GGUFs (`bake-lora`).

---

## 7. Plans, Licensing & Offline Activation

One **HoneaDevWrx encrypted offline** license unlocks **both** Neural Studio Desktop and Neural CLI:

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
neural license activate <key-or-offline-token>
```
Personal plans cover individuals and micro-indie builders with **fewer than 5 employees/developers AND under \$1M ARR** (up to **3 personal machines** on paid personal plans). Commercial plans support **1–200 seats** with **3 activations per seat**. **Priority Support** is included on **Commercial Pro**, **Ultimate**, and **Commercial Ultimate** (`Commercial Basic` and `Pro` receive standard support).

Licenses use a **30-day encrypted offline lease with up to 30 days of offline grace** before reverting safely to Basic without deleting any local models, regions, datasets, or adapters. Paid plans carry a **14-day refund window** ([honeadevwrx.com/refunds](https://www.honeadevwrx.com/refunds)).

For support, contact `support@honeadevwrx.com`.
