# CMakeVis User Guide

**CMakeVis** is a cross-platform **.NET 10 MAUI** visual CMake build-system designer for **Windows 10/11** and **Linux**.

It executes entirely locally on your development workstation with no cloud backend or telemetry, combining an interactive dependency graph, a modern `CMakePresets.json` inheritance designer, a token-level compiler and linker flag editor, package and SDK discovery wizards, a pre-flight install simulator, a live build console, and Visual Studio Code companion workflows.

---

## 1. Initialization, Opening Workspaces & Subprojects

- **Clean Startup Canvas:** Launching CMakeVis initializes an empty workspace (`UntitledProject`) ready for greenfield build authoring or loading an existing repository.
- **New Project:** Select **Project -> New Project** and specify a root directory; CMakeVis initializes an empty project referencing that folder without writing unsolicited starter files.
- **Open Folder:** Select **Project -> Open Folder** (or launch with `--open <path>`) to parse root and nested `add_subdirectory(...)` `CMakeLists.txt` files, `.cmake` includes, `CMakePresets.json` / `CMakeUserPresets.json`, `vcpkg.json` / `vcpkg-configuration.json` (including local overlay ports), `conanfile.txt`, and any existing CMake File-API reply or `CMakeCache.txt`. Large repositories display an asynchronous loading indicator while keeping the interface responsive.
- **Subprojects:** Select **`+ Subproject`** in the **Project** ribbon or directly under **Explorer** to register a relative subdirectory (for example `libs/core` or `apps/viewer`) and create its `CMakeLists.txt` entry. When adding targets, assign each target to either the root project or a subproject; source and header file pickers automatically scope and localize paths relative to that subproject directory.

---

## 2. Workspace Architecture & Collapsible Panels

- **Top Ribbon** (collapsible via `Collapse` / `Ribbon`):
  - **Project:** `New Project`, `Open Folder`, `Open in VS Code`, `+ Subproject`, Export mode selector (`Export: Per-Subproject CMake` or `Export: Single Combined CMake`), and `Export CMake`.
  - **Build & Toolchain:** `Configure`, `Build`, `Install`, `Run All`, `Configure Preset` selector, `Presets & Inheritance...`, and `Save Presets`.
  - **Panels & View:** Visibility toggles for Left Explorer, Right Target Information pane, Bottom Drawer, Graph Canvas Ribbon, and `Fit Graph to Screen`.
  - Select **`Maximize Graph`** in the ribbon header to collapse outer panels temporarily and dedicate the viewport to the dependency graph.
- **Left Explorer:** Provides `+ Subproject`, `+ Executable`, and `+ Library` action controls beneath the **Explorer** header, followed by persistent collapsible drawers for `SubProject` (with `VS Code` folder launch actions), `Executables`, `Shared Libraries`, `Static Libraries`, `Interface Libraries`, `Object Libraries` (with `Manage`), `Custom Targets`, and `Imported / External`.
- **Center Six-Tab Workspace:**
  1. **Graph** — Interactive node-and-wire CMake target canvas
  2. **Variables & Options** — Options, cache variables, compiler and linker flag tokens, subdirectory flag scopes, global settings, and preset quick-apply
  3. **Install Preview** — Simulated `install(...)` directory layout prior to compilation plus post-install verification on disk
  4. **Packages & External** — SDK discovery (Qt, Python, SWIG), `vcpkg.json` and local overlay ports, `conanfile.txt`, and `ExternalProject_Add` / `FetchContent`
  5. **Environment & Toolchain** — Visual **CMake Presets & Inheritance** designer plus fallback host compiler paths and environment variables
  6. **CMake Source** — Dual-mode view (**Project Hierarchy** per-subproject tree versus **Single Combined** view) with live `vcpkg.json` and `conanfile.txt` tabs, save and reload, and `Open in VS Code`
- **Right Target Information Pane & Bottom Drawer:** Displays detailed properties and inherited configuration for the selected target or dependency edge, while the resizable bottom drawer hosts **Diagnostics** and the live **Build Console**.

---

## 3. Interactive Dependency Graph & Background Object Libraries

- **Navigation Controls (`Tools` / `Filter` / `Layout` tabs):**
  - **Tools:** `Pointer` (select, reposition nodes, inspect connections), `Hand Pan` (drag canvas), and `Connect Targets` (drag output ports to library input ports to add `target_link_libraries` links).
  - While in **`Pointer`** mode, **middle-click drag** anywhere (including over nodes) pans the viewport and **mouse wheel / two-finger pinch and pan** controls smooth zoom.
- **Compact Cards & Directional Highlighting:** Nodes display type indicators and target names. Selecting a node highlights its directional downstream dependencies and upstream consumers while attenuating unrelated targets and populating **Target Information**. Double-clicking a target (or selecting `Edit Properties & Files...`) opens the full modal editor.
- **Filter & Layout Modes:** Switch between **Layered Dependency Flow** and **Subproject Clusters**, search by target name, or select `Custom Filter...` to isolate selected targets and their transitive neighborhoods.
- **Object Libraries as Background Collections:** `OBJECT` libraries remain off the main graph canvas to preserve clarity in complex architectures, avoiding synthetic pass-through edges and excluding post-configure internal targets (`*_autogen`, `ZERO_CHECK`). Manage `OBJECT` libraries via **Explorer -> Object Libraries -> Manage** or assign them within any consuming Executable, Shared, or Static library's properties to emit `$<TARGET_OBJECTS:...>`.

---

## 4. Target Properties, Compiler Flags & Subdirectory Scopes

- Double-click any target or navigate to **Target Information -> Edit Properties & Files...** to manage C/C++ standards (`C++11`–`C++23`), custom CMake target properties, localized source and header assignments, include directories, compile definitions, compile/link options, custom pre/post-build commands, and `install(...)` destinations.
- **Reset Props vs. Revert to Baseline:** Loaded workspaces capture target baselines on open so properties can be reset to CMake defaults or reverted to the original on-disk `CMakeLists.txt` state.
- **Compiler & Linker Flag Tokens (`Variables & Options -> Compiler & Linker Flags`):** Inspect, remove, restore, or append individual tokens for `CMAKE_C_FLAGS`, `CMAKE_CXX_FLAGS`, and per-configuration variables (`_DEBUG`, `_RELEASE`, `_RELWITHDEBINFO`, `_MINSIZEREL`), configure overrides inside any subdirectory scope (`add_subdirectory` scopes), and manage target-level flag removals (`$<REMOVE_ITEM>`).

---

## 5. Modern CMake Presets & Inheritance Designer

CMakeVis uses standard `CMakePresets.json` / `CMakeUserPresets.json` workflows (`cmake -S <root> --preset <name>`) to avoid cache or toolchain conflicts across MSVC, `clang-cl`, GCC, Clang, Ninja, and Visual Studio generators:

1. **Multi-Level Inheritance Tree & Provenance:** Existing presets (including `"include"` files and multi-parent `"inherits"`) are presented visually by hierarchy depth. Selecting a preset reveals its resolved settings alongside provenance badges (`[own]` vs. `[from '<ancestor>']`) for generator, `binaryDir`, `installDir`, `toolchainFile`, compilers, cache variables, and forwarded environment variables (`$env{...}`, `$penv{...}`, `VCPKG_KEEP_ENV_VARS`).
2. **Visual Editing & Creation:** Author hidden base templates (`+ Base Preset`), derived presets (`+ Child Preset`), or duplicates (`Duplicate`), toggle parent selections with cycle detection, select discovered host compilers (including Windows `clang-cl` bundled with Visual Studio or LLVM), and save directly to `CMakePresets.json` or `CMakeUserPresets.json`.
3. **System Default Preset Generation:** For repositories without an existing `CMakePresets.json`, CMakeVis prepares host defaults (`base-common`, optional package manager toolchain base, discovered compiler bases, and `-debug` / `-release` configurations using `${sourceDir}/build/${presetName}` and `${sourceDir}/install/${presetName}`), editable prior to saving.
4. **Simultaneous vcpkg + Conan Chaining:** When both **vcpkg** and **Conan** are enabled (`Both: vcpkg + Conan Chained`), CMakeVis sets `toolchainFile` to `$env{VCPKG_ROOT}/scripts/buildsystems/vcpkg.cmake` and sets cache variable `VCPKG_CHAINLOAD_TOOLCHAIN_FILE` to `${sourceDir}/build/${presetName}/conan_toolchain.cmake`, running `conan install` prior to `cmake --preset` configuration so both package managers interoperate cleanly.

---

## 6. Packages, Local vcpkg Overlays & SDK Wizards

- **vcpkg (`vcpkg.json` & `vcpkg-configuration.json`):** Add or remove port dependencies, manage version overrides, configure overlay port directories (for example `./vcpkg-port-overlays/ports`), and author local port overlays (`portfile.cmake` + overlay `vcpkg.json`), with optional template cloning from `%VCPKG_ROOT%/ports`.
- **Conan & External Targets:** Manage `conanfile.txt` requirements and generators (`CMakeDeps`, `CMakeToolchain`) alongside `ExternalProject_Add` and `FetchContent` targets.
- **SDK Import Wizards (`Packages & External -> SDKs & find_package`):** Discover and configure **Qt** components (`Core`, `Gui`, `Widgets`, `Svg`, `Network`, and related modules), **Python3** (including `Development.SABIModule` Stable ABI support), and **SWIG** wrapper modules (`swig_add_library`).

---

## 7. Export, Pre-Flight Install Preview & Live Pipeline Console

- **Flexible CMake Export:** Choose **Per-Subproject CMake** to generate root and subdirectory `CMakeLists.txt` files (or apply targeted scoped updates on hand-authored repositories without overwriting custom logic), or **Single Combined CMake** for a self-contained root `CMakeLists.txt`. Unmodified on-disk `vcpkg.json` manifests are preserved unless changed in-session.
- **Install Preview:** Inspect predicted runtime, shared/static/import library, PDB, public header, and `lib/cmake` deployment paths prior to invoking CMake.
- **Non-Blocking Execution Modal & Console Auto-Scroll:** Invoking `Configure`, `Build`, `Install`, or `Run All` executes CMake asynchronously on Windows (including `vcvarsall.bat` and `VCPKG_ROOT` environment capture) and Linux while streaming live logs to a movable modal and bottom **Build Console**. Scrolling upward or clicking inside the terminal pauses `Auto-scroll` during inspection; selecting **`Scroll to Bottom`** (or pressing `Ctrl+End`) jumps to the latest line and resumes auto-scrolling.
- **Diagnostics:** Compiler, linker, and CMake errors are parsed globally and mapped back to offending target cards on the graph.

---

## 8. Opening Projects, Files & Diagnostics in Visual Studio Code

CMakeVis locates the local Visual Studio Code CLI (`code` / `code.cmd`) and integrates throughout the workspace:
- **Top Project Ribbon (`Open in VS Code`)** — opens the workspace root in Visual Studio Code.
- **Left Explorer (`VS Code` button per SubProject)** — opens a specific subproject directory.
- **Target Inspector (`VS Code`, `Folder in Code`, and `Code` per file)** — opens the target's defining `CMakeLists.txt`, subfolder, or any assigned source or header file.
- **CMake Source Editor (`Open in VS Code`)** — opens the currently inspected CMake or manifest file.
- **Diagnostics Drawer (`VS Code` button per diagnostic)** — jumps directly to exact `file:line:column` (`code -g <file>:<line>`).

Consult the [VS Code Companion Extension Guide](VSCODE_EXTENSION.md) for launching CMakeVis directly from Visual Studio Code with active **CMake Tools** presets.
