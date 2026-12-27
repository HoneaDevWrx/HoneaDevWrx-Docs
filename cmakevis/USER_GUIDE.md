# CMakeVis — Product Overview & Complete User Guide

**CMakeVis** is developed by **HoneaDevWrx** for **Windows 10/11** and **Linux** to help C and C++ developers visually understand multi-directory build systems and configure targets, compiler flags, `CMakePresets.json` hierarchies, and package dependencies rapidly without hand-scripting boilerplate CMake code or troubleshooting toolchain nuances manually.

> **5-Minute Quick Start:** Install CMakeVis → click **Project → Open Folder** → pick a folder with `CMakeLists.txt` → inspect links visually (free Basic) or double-click nodes to edit/build (Pro+). See [Plain-Language Glossary](../glossary.html) and [changelog.html](changelog.html).

---

## Contents

1. [Projects, Subprojects & Baseline Snapshots](#1-projects-subprojects--baseline-snapshots)
2. [Workspace Shell, Ribbons, Explorer & Target Inspector](#2-workspace-shell-ribbons-explorer--target-inspector)
3. [Dependency Graph Interactions, Visual Semantics & Object Libraries](#3-dependency-graph-interactions-visual-semantics--object-libraries)
4. [Target Properties Modal & Per-Target Configuration](#4-target-properties-modal--per-target-configuration)
5. [Build Options, Cache Variables & Token-Level Compiler/Linker Flags](#5-build-options-cache-variables--token-level-compilerlinker-flags)
6. [Modern CMake Presets, Provenance & Toolchain Chaining](#6-modern-cmake-presets-provenance--toolchain-chaining)
7. [Package Managers, Local vcpkg Port Overlays & SDK Wizards](#7-package-managers-local-vcpkg-port-overlays--sdk-wizards)
8. [Pre-Flight Install Preview & Dual-Mode CMake Source Editor](#8-pre-flight-install-preview--dual-mode-cmake-source-editor)
9. [Build Execution Pipeline, Smart Auto-Scroll & Diagnostic Correlation](#9-build-execution-pipeline-smart-auto-scroll--diagnostic-correlation)
10. [Visual Studio Code Integration & CLI Reference](#10-visual-studio-code-integration--cli-reference)
11. [Pricing, Editions, License Activation & Automatic Updates](#11-pricing-editions-license-activation--automatic-updates)

---

## 1. Projects, Subprojects & Baseline Snapshots

Download the latest Windows Online or Offline Installer (`CMakeVis-Online-Setup-*.exe` / `CMakeVis-Setup-*.exe`) or Linux Online or Offline Installer (`.run`) from [www.honeadevwrx.com/downloads#cmakevis](https://www.honeadevwrx.com/downloads#cmakevis). Installers support Per-User or Global (UAC / `pkexec`) scope, detect and cleanly replace older versions, and schedule automatic integrity-verified updates (also accessible via **Help -> Check for Updates...**); Microsoft Store package installs (Coming Soon) remain Store-managed.

- **Clean Startup Canvas:** Launching CMakeVis opens an empty workspace (`UntitledProject`, CMake `3.24`, `C++20`) with generated in-memory system default presets ready for greenfield authoring or opening an existing repository.
- **New Project:** Select **Project -> New Project** and designate a root directory; CMakeVis initializes the workspace root without writing unsolicited files to disk.
- **Open Folder:** Select **Project -> Open Folder** (or launch with `--open <path>`) to asynchronously parse root and nested `add_subdirectory(...)` `CMakeLists.txt` files, `.cmake` includes, `CMakePresets.json` / `CMakeUserPresets.json` (including `"include"` chains), `vcpkg.json` / `vcpkg-configuration.json` + local port overlays, `conanfile.txt` / `conanfile.py`, and existing `CMakeCache.txt` or CMake File-API replies.
- **Subprojects & Path Localization:** Click **`+ Subproject`** in the **Project** ribbon or **Explorer** to register a relative subdirectory (for example `libs/core_math` or `apps/studio_gui`). File pickers and unassigned local source scanners automatically filter and display paths relative to that subproject.
- **Baseline Snapshots:** Opening a repository captures a per-target baseline snapshot so individual targets can later be reverted to disk state.
- **Local Workstation Preferences:** Recent workspace history and custom executable overrides (`cmake`, `ninja`, `vcpkg`, and VS Code CLI paths) persist locally in `%LocalAppData%\CMakeVis\settings.json` on Windows and `~/.local/share/CMakeVis/settings.json` on Linux.

---

## 2. Workspace Shell, Ribbons, Explorer & Target Inspector

![CMakeVis Workspace Layout](../assets/images/cmakevis-workspace-graph.png)

- **Top Header & Three-Tab Ribbon:** Displays `CMakeVis — <ProjectName>`, live `Preset | Build | Install` status pill, pipeline `Stop` button, `Maximize Graph` / `Restore Panels` toggle, and `Collapse` / `Ribbon` across:
  - **Project:** `New Project`, `Open Folder`, `Open in VS Code`, `+ Subproject`, Export mode selector (`Export: Per-Subproject CMake` or `Export: Single Combined CMake`), and `Export CMake`.
  - **Build & Toolchain:** `Configure`, `Build`, `Install`, `Run All`, `Configure Preset` selector, `Presets & Inheritance...`, and `Save Presets`.
  - **Panels & View:** Toggles for Left Explorer, Right Info, Bottom Drawer, Canvas Ribbon, and `Fit Graph to Screen`.
- **Global Error Banner:** Surfaces immediately beneath the top ribbon whenever global build or CMake configuration errors occur, providing one-click `Inspect Console` and `Clear` actions.
- **Left Explorer:** Provides `+ Subproject`, `+ Executable`, and `+ Library` actions above eight collapsible drawers (`SubProject` with `VS Code` shortcuts, `Executables`, `Shared Libraries`, `Static Libraries`, `Interface Libraries`, `Object Libraries` with `Manage`, `Custom Targets`, and `Imported / External`), diagnostic counters, and indented `[TGT]`/`[IMP]`/`[OBJ]` links.
- **Center Six-Tab Workspace:** `Graph`, `Variables & Options`, `Install Preview`, `Packages & External`, `Environment & Toolchain`, and `CMake Source`.
- **Right Target Information Inspector:** Selecting a link lets you inspect generator conditions, change visibility (`Private`, `Public`, `Interface`), or remove the link. Selecting a target provides shortcuts (`CMake Source`, `VS Code`, `Folder in Code`), `Edit Properties & Files...`, `Reset Props`, and eight collapsible inspector drawers including `Effective & Inherited Config` and an unassigned local file scanner.

---

## 3. Dependency Graph Interactions, Visual Semantics & Object Libraries

![CMakeVis Layered Flow & Transitive Highlighting](../assets/images/cmakevis-graph-focus.png)

- **Canvas Tools (`Tools` / `Filter` / `Layout`):**
  - `Pointer (Select / Move)`: Select and reposition nodes, double-click to edit properties, or drag directly from a node's right output port to another node's left input port to add `target_link_libraries` edges.
  - `Hand Pan` & Always-On Gestures: Pan via `Hand Pan` or anytime in `Pointer` mode via middle-mouse drag, mouse wheel zoom (`0.08x–3.0x`), two-finger pinch/pan, or the floating bottom-right HUD.
  - `Connect Targets` & Cycle Detection: Live rubber-band wires preview green when valid or red when invalid (self-link, linking from imported target, linking an executable, duplicate edge, or circular dependency detected via breadth-first traversal).
  - `+ Package / Ext`: Opens the four-tab **Add Package / External Library** modal (`vcpkg`, `Conan`, `ExternalProject`, `FetchContent`) with `Quick Pick Popular Package...` catalog auto-fill for package names, `find_package`/Conan references, and imported `::` targets.
- **Filtering & Layouts:** Filter by target name (`Search / dim...`), subproject, preset filter modes, or `Filter Targets...`. Toggle `Tree Glow` for directional neighborhood highlighting, and switch between `Layered Flow` and `Subproject Clusters`.
- **Background `OBJECT` Libraries:** `OBJECT` libraries live off-canvas under **Object Libs** / **Explorer -> Object Libraries -> Manage** (`$<TARGET_OBJECTS:...>`), while File-API enrichment filters internal `ZERO_CHECK`, `ALL_BUILD`, `*_autogen`, and `_deps/` clutter.

| Graph Element | Visual Style & Semantics |
| --- | --- |
| **Executable** | Blue-accented solid card (`EXE`). |
| **Project Libraries** | Emerald-accented solid cards (`STATIC`, `SHARED`, `MODULE`, `IFACE`), showing embedded `OBJECT` library count when present. |
| **Custom Target** | Amber-accented solid card (`CUSTOM`). |
| **Imported / Package Targets** | Dashed cards styled by origin: `VCPKG IMP` (violet), `CONAN IMP` (magenta), `EXT IMP` (orange), `FETCH IMP` (amber), `IMPORTED` (slate). |
| **Dependency Wires** | Directed cubic Beziers with `PRIV`, `PUB`, `IFACE`, or dotted `DEP` pills (`*` denotes a generator condition). |

---

## 4. Target Properties Modal & Per-Target Configuration

Double-click any node (or click **Edit Properties & Files...**) to open the five-tab **Target Properties & Files** modal:

1. **General & Properties:** Target name, kind, subproject assignment, C++/C standards (`C++11`–`C++23`, `C90`–`C23`), seven standard string properties (`OUTPUT_NAME`, `PREFIX`, `SUFFIX`, `DEBUG_POSTFIX`, `VERSION`, `SOVERSION`, `FOLDER`), eight boolean property switches (`POSITION_INDEPENDENT_CODE`, `WINDOWS_EXPORT_ALL_SYMBOLS`, `WIN32_EXECUTABLE`, `AUTOMOC`, `AUTOUIC`, `AUTORCC`, `INTERPROCEDURAL_OPTIMIZATION`, `EXCLUDE_FROM_ALL`), and custom properties.
2. **Files & PCH:** Add existing/stub files, run `+ Scan Folder...`, assign subproject files via `+ Assign All Found`, set file categories/visibilities, remove missing entries, and configure `target_precompile_headers`.
3. **Dependencies & Objects:** Manage linked dependencies, visibilities, `OBJECT` library embedding, and `target_link_directories`.
4. **Compiler & Linker Flags:** Suppress inherited flag chips in Inspector previews, compose per-configuration/language flags (`$<$<CONFIG:...>:...>` and `$<$<COMPILE_LANGUAGE:...>:...>`), and manage scoped include directories, compile definitions, compile options, and link options.
5. **Install & Custom Steps:** Configure `RUNTIME`/`LIBRARY`/`ARCHIVE`/`PUBLIC_HEADER` destinations, `COMPONENT`, `EXPORT` sets, `OPTIONAL` rules, and `PreBuild`/`PreLink`/`PostBuild` commands.

Use **Reset Properties to Defaults** to clear properties while retaining files/links, or **Revert to Loaded CMake** to restore the disk baseline.

---

## 5. Build Options, Cache Variables & Token-Level Compiler/Linker Flags

- **Options & Variables:** Filter, add, reset, or toggle `option(...)` switches with `-D` overrides, edit cache variables, and import `CMakeCache.txt` values.
- **Compiler & Linker Flags:** Inspect and modify 27 standard toolchain flag variables filtered by scope, configuration, and category. Click default token chips to remove individual flags via `string(REPLACE ...)`, enable `Wipe Defaults`, append custom tokens, or click **`+ Subdir Override Scope`** to scope flag and directory compile/link overrides per `add_subdirectory`.
- **Presets & Global Settings:** Apply configure presets, configure global default C++ standard and `CMAKE_WINDOWS_EXPORT_ALL_SYMBOLS`, edit global includes/definitions/flags, and inspect subdirectories, `.cmake` modules, `find_library` entries, and `CTest` tests.

---

## 6. Modern CMake Presets, Provenance & Toolchain Chaining

![CMakeVis Presets & Inheritance Designer](../assets/images/cmakevis-presets-designer.png)

- **Inheritance Tree & Provenance:** Models `CMakePresets.json`, `CMakeUserPresets.json`, and `"include"` files visually with origin badges (`[own]`, `[from '<ancestor>']`, `[unset]`) and macro expansion (`${sourceDir}`, `${presetName}`, `${generator}`, `$env{...}`, `$penv{...}`).
- **Visual Authoring & Host Defaults:** Create `+ Base Preset`, `+ Child Preset`, `Duplicate`, or `System Defaults`; toggle cycle-safe parent chips; choose discovered compilers; and configure `VCPKG_KEEP_ENV_VARS` or cache variables.
- **Simultaneous `vcpkg` + Conan Chaining:** Selecting **Both: vcpkg + Conan Chained** sets `toolchainFile` to `$env{VCPKG_ROOT}/scripts/buildsystems/vcpkg.cmake` and sets `VCPKG_CHAINLOAD_TOOLCHAIN_FILE` to `${sourceDir}/build/${presetName}/conan_toolchain.cmake`, running `conan install` prior to `cmake --preset` configure automatically.

---

## 7. Package Managers, Local vcpkg Port Overlays & SDK Wizards

- **SDK Wizards (`SDKs & find_package`):** Auto-discover host SDKs and generate idiomatic CMake wiring for **Qt5/Qt6** (16 components + `AUTOMOC`/`AUTOUIC`/`AUTORCC`), **Python3** (including `Development.SABIModule` Stable ABI), and **SWIG** (`swig_add_library` for `python`, `csharp`, `java`, `lua`, `javascript`).
- **vcpkg & Overlays:** Manage `vcpkg.json` dependencies, version overrides, and `vcpkg-configuration.json` overlay port directories, or author local port overlays (`portfile.cmake` + overlay `vcpkg.json`) with optional upstream template cloning from `%VCPKG_ROOT%/ports`.
- **Conan & External Targets:** Configure `conanfile.txt` requirements (`CMakeDeps`, `CMakeToolchain`), `ExternalProject_Add`, and `FetchContent`, or add packages directly from the graph toolbar via **`+ Package / Ext`** with **`Quick Pick Popular Package...`** catalog auto-fill.

---

## 8. Pre-Flight Install Preview & Dual-Mode CMake Source Editor

![CMakeVis Install Preview & Compiler Flags](../assets/images/cmakevis-install-flags.png)

- **Install Preview:** Simulates predicted deployment hierarchies (`bin/`, `lib/`, `include/`, `lib/cmake/`), marks existing artifacts `ON DISK` with sizes, and enables installation for excluded targets in one click.
- **CMake Source Editor & Hand-Authored Preservation:** Switch between **Project Hierarchy** and **Single Combined** alongside live `vcpkg.json`, `vcpkg-configuration.json`, and `conanfile.txt` previews. On loaded multi-directory projects, **Export Per-Subproject** / **Scoped Export** patches modified options/variables in-place and inserts visual updates inside `# BEGIN CMAKEVIS OVERRIDES` ... `# END CMAKEVIS OVERRIDES` blocks without overwriting hand-authored CMake logic or modifying untouched `vcpkg.json` files.

---

## 9. Build Execution Pipeline, Smart Auto-Scroll & Diagnostic Correlation

- **Asynchronous Execution:** `Configure`, `Build`, `Install`, and `Run All` capture Windows `vcvarsall.bat` environments automatically, attach CMake File-API client queries, and stream live output into the movable **Pipeline Execution** modal (supporting `Hide to Background` without canceling) and bottom **Build Console**.
- **Smart Auto-Scroll:** Clicking or scrolling upward pauses `Auto-scroll`; clicking **`Scroll to Bottom`** (or pressing `Ctrl+End`) jumps to the latest line and resumes live scrolling.
- **Five-Stage Error Correlation:** Correlates compiler, linker, and CMake errors back to owning target cards on the graph; target-unassigned or global configuration errors trigger the top **Global Error Banner** (`Inspect Console` / `Clear`).

---

## 10. Visual Studio Code Integration & CLI Reference

CMakeVis locates `code` / `code.cmd` and provides direct launch buttons in the **Project** ribbon (`Open in VS Code`), **Left Explorer** subproject rows (`VS Code`), **Target Information** (`VS Code`, `Folder in Code`, and per-file `Code`), **CMake Source** (`Open in VS Code`), and **Diagnostics** (`code -g <file>:<line>`).

For VS Code preset synchronization and CLI arguments (`--open` and `--preset`), see the [VS Code Companion Extension Guide](VSCODE_EXTENSION.md).

---

## 11. Pricing, Editions, License Activation & Automatic Updates

| Edition | Pricing | What's Included |
| --- | --- | --- |
| **Basic** | **Free forever** | Read-only visual inspection of dependency graphs, File-API replies, presets, flags, packages, and install layouts; PNG dependency graph export; free VS Code extension. |
| **Pro** | **$7.99/mo** or **$79/yr** | Full visual authoring, surgical/hierarchical export, Presets & dual `vcpkg`/Conan studio, live configure/build/install pipeline, up to **3 personal machines** (Windows & Linux), and **30-day offline grace**. |
| **Commercial** | **$12.99/seat/mo** or **$129/seat/yr** | Everything in Pro plus organizational rights, **3 activations per seat**, transferable company seats, B2B invoices, and **Business Priority Support**. |

### Activating Your License Key

1. Purchase a Pro or Commercial plan at [www.honeadevwrx.com/pricing](https://www.honeadevwrx.com/pricing?category=dev-tools) to receive your `CMV-...` license key.
2. Inside CMakeVis, open **Help -> License & Support...** (you can also use **Report Bug / Request Feature** directly from this dialog).
3. Paste your `CMV-...` license key and click **Activate**. Once activated, CMakeVis displays your active edition status cleanly with a **Switch / Replace License Key** toggle for replacement keys.

- **30-Day Offline Grace:** Activated Pro and Commercial licenses work offline for up to **30 days** between automatic background refreshes while online.
- **Self-Service Portal & Commercial Governance:** Manage subscriptions, B2B VAT/Tax ID PDF invoices, activated machines, and replacement keys at [www.honeadevwrx.com/manage/](https://www.honeadevwrx.com/manage/). All Personal and Commercial accounts require purchase-email verification (6-digit one-time code) to access the portal (license keys and offline license files cannot sign into `/manage/`), and reducing Commercial seat counts automatically trims oldest-seen excess activations.
- **Automatic Updates (Windows & Linux Direct Installs):** Direct installer builds (Windows `.exe` and Linux `.run`) check periodically for newer releases with automatic integrity-verified updates, and **Help -> Check for Updates...** (or the **About** modal) launches the updater without interrupting active builds. Microsoft Store package installs (Coming Soon) remain managed by the Microsoft Store.
- **Links:** [Software Development Tools](https://www.honeadevwrx.com/products/dev-tools) | [Downloads](https://www.honeadevwrx.com/downloads#cmakevis) | [Pricing](https://www.honeadevwrx.com/pricing?category=dev-tools)
