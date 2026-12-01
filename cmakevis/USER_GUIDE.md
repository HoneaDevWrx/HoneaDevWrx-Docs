# CMakeVis User Guide

**CMakeVis** is a cross-platform **.NET 10 MAUI** visual CMake build-system designer for **Windows 10/11** (WinUI 3 / Microsoft Store `34743JMHonea.CMakeVis`) and **Linux** (GTK4 / Flatpak `com.honeadevwrx.CMakeVis` / Snap / AppImage / `.deb`).

It runs 100% locally on your development workstation with no cloud backend or telemetry, combining an interactive dependency graph, modern `CMakePresets.json` inheritance designer, compiler/linker flag editor, package/SDK wizards, pre-flight install simulator, live build terminal, and VS Code companion workflows.

---

## 1. Getting Started: Blank Canvas, Opening Workspaces & Subprojects

- **Blank Startup Canvas:** Launching CMakeVis opens to a clean blank workspace (`UntitledProject`) ready for greenfield authoring or loading an existing repository.
- **New Project:** Click **Project -> New Project**, select a root directory, and CMakeVis initializes an empty project referencing that folder without generating unwanted starter files.
- **Open Folder:** Click **Project -> Open Folder** (or launch with `--open <path>`) to parse root and nested `add_subdirectory(...)` `CMakeLists.txt` files, `.cmake` includes, `CMakePresets.json` / `CMakeUserPresets.json`, `vcpkg.json` / `vcpkg-configuration.json` (including local overlay ports), `conanfile.txt`, and any existing CMake File-API reply / `CMakeCache.txt`. Heavy repositories display an async loading indicator while keeping the UI responsive.
- **Subprojects:** Click **`+ Subproject`** in the **Project** ribbon or directly under **Explorer** to register a relative subfolder (for example `libs/core` or `apps/viewer`) and create its `CMakeLists.txt` entry. When adding targets, select whether the target belongs to the root project or a subproject; available source/header file pickers automatically scope and localize paths relative to that subproject directory.

---

## 2. Workspace Layout & Collapsible Panels

- **Top Ribbon** (collapsible via `▲ Collapse` / `▼ Ribbon`):
  - **Project:** `New Project`, `Open Folder`, `Open in VS Code`, `+ Subproject`, Export mode selector (`Export: Per-Subproject CMake` or `Export: Single Combined CMake`), and `Export CMake`.
  - **Build & Toolchain:** `Configure`, `Build`, `Install`, `▶ Run All`, `Configure Preset` selector, `⚙ Presets & Inheritance...`, and `💾 Save Presets`.
  - **Panels & View:** Quick toggles for Left Explorer, Right Target Information pane, Bottom Drawer, Graph Canvas Ribbon, and `Fit Graph to Screen`.
  - Use **`⛶ Maximize Graph`** in the ribbon header to temporarily collapse all outer panels and dedicate the entire window to the dependency graph.
- **Left Explorer:** Compact `+ Subproject`, `+ Executable`, and `+ Library` action buttons beneath the **Explorer** title followed by persistent collapsible drawers for `SubProject` (with `VS Code` folder launch buttons), `Executables`, `Shared Libraries`, `Static Libraries`, `Interface Libraries`, `Object Libraries` (with `Manage`), `Custom Targets`, and `Imported / External`.
- **Center 6-Tab Workspace:**
  1. **Graph** — Interactive node-and-wire CMake target canvas
  2. **Variables & Options** — Options, cache variables, compiler/linker flag tokens, subdirectory flag scopes, global settings, and preset quick-apply
  3. **Install Preview** — Simulated `install(...)` directory tree before building + on-disk verification after install
  4. **Packages & External** — SDK discovery (Qt, Python, SWIG), `vcpkg.json` + local overlay ports, `conanfile.txt`, and `ExternalProject_Add` / `FetchContent`
  5. **Environment & Toolchain** — Visual **CMake Presets & Inheritance** designer plus fallback host compiler paths & environment variables
  6. **CMake Source** — Dual-mode editor (**Project Hierarchy** per-subproject tree vs. **Single Combined** view) with live `vcpkg.json` / `conanfile.txt` tabs, save & reload, and `Open in VS Code`
- **Right Target Information Pane & Bottom Drawer:** Shows full details and inherited configuration for the selected target or dependency wire, while the resizable bottom drawer holds **Diagnostics** and the live **Build Console**.

---

## 3. Interactive Dependency Graph & Background Object Libraries

- **Clear Navigation Controls (`Tools` / `Filter` / `Layout` tabs):**
  - **Tools:** `Pointer` (select, move nodes, inspect connections), `Hand Pan` (drag canvas), and `Connect Targets` (drag output ports to library input ports to add `target_link_libraries`).
  - Even while in **`Pointer`** mode, you can **middle-click drag** anywhere (including over nodes) to pan and use **mouse wheel / two-finger touch pinch & pan** to zoom smoothly.
- **Compact Cards & Directional Highlighting:** Nodes display concise type graphics and target names. Clicking a node highlights its directional downstream dependencies and upstream consumers while dimming unrelated targets and opening **Target Information**. Double-clicking a target (or clicking `⚙ Edit Properties & Files...`) opens the full modal editor.
- **Filter & Layout Modes:** Switch between **Layered Dependency Flow** and **Subproject Clusters**, search by target name, or click `Custom Filter...` to isolate selected targets and their transitive neighborhoods.
- **Object Libraries as Background Collections:** `OBJECT` libraries stay off the main graph canvas to keep complex architectures clean (no synthetic `"VIA OBJ"` edge clutter or post-configure internal `_autogen` / `ZERO_CHECK` node bloat). Manage `OBJECT` libraries via the **Explorer -> Object Libraries -> Manage** button or assign/unassign them inside any consuming Executable, Shared, or Static library's properties to emit `$<TARGET_OBJECTS:...>`.

---

## 4. Target Properties, Compiler Flags & Subdirectory Scopes

- Double-click any target or use **Target Information -> Edit Properties & Files...** to manage C/C++ standards (`C++11`–`C++23`), custom CMake target properties, localized source/header assignment and disk scaffolding, include directories, compile definitions, compile/link options, custom pre/post-build commands, and `install(...)` destinations.
- **Reset Props vs. Revert to Baseline:** Loaded workspaces snapshot target baselines on open so you can reset properties to CMake defaults or revert back to the original loaded `CMakeLists.txt` state.
- **Compiler & Linker Flag Tokens (`Variables & Options -> Compiler & Linker Flags`):** Inspect, remove, restore, or append individual tokens for `CMAKE_C_FLAGS`, `CMAKE_CXX_FLAGS`, and per-configuration flags (`_DEBUG`, `_RELEASE`, `_RELWITHDEBINFO`, `_MINSIZEREL`), override flags inside any subdirectory scope (`add_subdirectory` scopes), and customize target-level flag removals (`$<REMOVE_ITEM>`).

---

## 5. Modern CMake Presets & Inheritance Designer

CMakeVis uses standard `CMakePresets.json` / `CMakeUserPresets.json` workflows (`cmake -S <root> --preset <name>`) to avoid cache or toolchain conflicts across MSVC, `clang-cl`, GCC, Clang, Ninja, and Visual Studio generators:

1. **Multi-Level Inheritance Tree & Provenance:** Existing presets (including `"include"` files and multi-parent `"inherits"`) are displayed visually by hierarchy depth. Selecting any preset shows its effective resolved settings alongside exact origin badges (`[own]` vs. `[from '<ancestor>']`) for generator, `binaryDir`, `installDir`, `toolchainFile`, compilers, cache variables, and forwarded environment variables (`$env{...}`, `$penv{...}`, `VCPKG_KEEP_ENV_VARS`).
2. **Visual Editing & Creation:** Create hidden base templates (`+ Base Preset`), derived presets (`+ Child Preset`), or duplicates (`⧉ Duplicate`), toggle parent checkboxes without creating cycles, pick discovered host compilers (including Windows `clang-cl` bundled with Visual Studio or LLVM), and save directly to `CMakePresets.json` or `CMakeUserPresets.json`.
3. **System Default Preset Generation:** For projects without an existing `CMakePresets.json`, CMakeVis prepares sensible host defaults (`base-common`, optional package manager toolchain base, discovered compiler bases, and `-debug` / `-release` build presets with `${sourceDir}/build/${presetName}` and `${sourceDir}/install/${presetName}`), editable before saving.
4. **Simultaneous vcpkg + Conan Chaining:** When both **vcpkg** and **Conan** are enabled on a preset (`Both: vcpkg + Conan Chained`), CMakeVis sets `toolchainFile` to `$env{VCPKG_ROOT}/scripts/buildsystems/vcpkg.cmake` and sets cache variable `VCPKG_CHAINLOAD_TOOLCHAIN_FILE` to `${sourceDir}/build/${presetName}/conan_toolchain.cmake` (running `conan install` prior to `cmake --preset` configure so both package managers interoperate cleanly).

---

## 6. Packages, Local vcpkg Overlays & SDK Wizards

- **vcpkg (`vcpkg.json` & `vcpkg-configuration.json`):** Add/remove port dependencies, manage version overrides, configure overlay port directories (e.g. `./vcpkg-port-overlays/ports`), and create or edit local port overlays (`portfile.cmake` + overlay `vcpkg.json`) with optional upstream port cloning from `%VCPKG_ROOT%/ports`.
- **Conan & External Targets:** Manage `conanfile.txt` requirements and generators (`CMakeDeps`, `CMakeToolchain`) as well as `ExternalProject_Add` and `FetchContent` targets.
- **SDK Import Wizards (`Packages & External -> SDKs & find_package`):** Auto-discover and configure **Qt** components (`Core`, `Gui`, `Widgets`, `Svg`, `Network`, etc.), **Python3** (including `Development.SABIModule` Stable ABI settings), and **SWIG** Python/C# wrapper modules (`swig_add_library`).

---

## 7. Export, Pre-Flight Install Preview & Live Pipeline Terminal

- **Flexible CMake Export:** Choose **Per-Subproject CMake** to emit root + subdirectory `CMakeLists.txt` files (or apply targeted scoped updates on hand-authored repositories without rewriting custom logic) or **Single Combined CMake** for a self-contained root `CMakeLists.txt`. Untouched on-disk `vcpkg.json` manifests are preserved unless modified in-session.
- **Install Preview:** Inspect predicted runtime, shared/static/import library, PDB, public header, and `lib/cmake` export paths before invoking CMake.
- **Non-Blocking Execution Modal & Console Auto-Scroll:** Clicking `Configure`, `Build`, `Install`, or `▶ Run All` runs CMake asynchronously on Windows (`vcvarsall.bat` + `VCPKG_ROOT` environment capture included) and Linux while streaming live logs to a responsive modal and bottom **Build Console**. Scrolling up or clicking into the terminal pauses `Auto-scroll` so you can read errors; clicking **`⬇ Scroll to Bottom`** (or pressing `Ctrl+End`) jumps to the end and resumes auto-scrolling.
- **Diagnostics:** Compiler, linker, and CMake errors are parsed globally and mapped back to offending target cards on the graph.

---

## 8. Opening Projects, Files & Errors in VS Code

CMakeVis discovers the local VS Code CLI (`code` / `code.cmd`) and integrates throughout the UI:
- **Top Project Ribbon (`Open in VS Code`)** — opens the workspace root in VS Code.
- **Left Explorer (`VS Code` button per SubProject)** — opens a specific subproject folder.
- **Target Inspector (`VS Code`, `Folder in Code`, and `Code` per file)** — opens the target's defining `CMakeLists.txt`, subfolder, or any assigned source/header file.
- **CMake Source Editor (`Open in VS Code`)** — opens the currently inspected CMake or manifest file.
- **Diagnostics Drawer (`VS Code` button per diagnostic)** — jumps directly to exact `file:line:column` (`code -g <file>:<line>`).

See the [VS Code Companion Extension Guide](VSCODE_EXTENSION.md) for launching CMakeVis directly from VS Code with active **CMake Tools** presets.
