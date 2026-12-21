# CMakeVis Companion Extension for Visual Studio Code

The **CMakeVis VS Code Extension** integrates **CMakeVis** directly with **Visual Studio Code** and **VS Code CMake Tools** (`ms-vscode.cmake-tools`), launching repositories and subprojects directly from the Explorer, Editor Title bars, or Status Bar with automatic configure preset handoff and workspace change monitoring.

---

## Contents

1. [Extension Capabilities](#1-extension-capabilities)
2. [Installation (.vsix)](#2-installation-vsix)
3. [Command Palette Reference](#3-command-palette-reference)
4. [Configuration Settings](#4-configuration-settings)
5. [Bi-Directional CMake Tools Sync](#5-bi-directional-cmake-tools-sync)
6. [CMakeVis CLI Arguments](#6-cmakevis-cli-arguments)

---

## 1. Extension Capabilities

- **Status Bar Shortcut:** Displays `CMakeVis (<activePreset>)` in the lower-left VS Code status bar whenever the active workspace contains `CMakeLists.txt` or `CMakePresets.json`.
- **CMake Tools Preset Synchronization:** Queries `ms-vscode.cmake-tools` for the active configure preset (`cmake.activeConfigurePresetName` / `cmake.configurePreset`) and launches CMakeVis with `--open <folder> --preset <activePreset>`.
- **Editor Title Bar Action:** Displays a CMakeVis launch control in the editor title bar when inspecting `CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, or `vcpkg.json`.
- **Explorer Context Menu:** Right-click any subproject folder, `CMakeLists.txt`, or `CMakePresets.json` in the VS Code Explorer and select **CMakeVis: Open Folder / Subproject in CMakeVis**.
- **Interactive Preset Picker:** Parses non-hidden configure presets from `CMakePresets.json` and `CMakeUserPresets.json` (including `"include"` files), switches CMake Tools to the selected preset, and opens CMakeVis directly to that preset.

---

## 2. Installation (`.vsix`)

The companion `cmakevis-vscode.vsix` extension is free and included with your CMakeVis installation folder, or available for download from [www.honeadevwrx.com/downloads#cmakevis](https://www.honeadevwrx.com/downloads#cmakevis).

### Option A: Install from the VS Code Interface

1. Open Visual Studio Code and open the **Extensions** panel (`Ctrl+Shift+X`).
2. Click the **`...`** (Views and More Actions) menu and choose **Install from VSIX...**.
3. Select `cmakevis-vscode.vsix` from your CMakeVis installation directory or downloads folder.

### Option B: Install via Command Line

```powershell
code --install-extension cmakevis-vscode.vsix
```

### Executable Discovery Order

1. User setting `cmakevis.executablePath` (when non-empty and pointing to a valid executable on disk).
2. System `PATH` and standard installation directories (`%LocalAppData%\Programs\CMakeVis\CMakeVis.exe`, `%ProgramFiles%\CMakeVis\CMakeVis.exe`, `/opt/cmakevis`, `/usr/bin/cmakevis`).

If the CMakeVis binary cannot be resolved automatically on initial invocation, the extension prompts with a native file selector and persists the selected path to global `cmakevis.executablePath`.

---

## 3. Command Palette Reference

| Command Identifier | Command Title | Description |
| --- | --- | --- |
| `cmakevis.openDesigner` | **CMakeVis: Open Visual CMake Designer** | Opens the nearest root CMake workspace in CMakeVis using the active CMake Tools configure preset. |
| `cmakevis.openFolderInCMakeVis` | **CMakeVis: Open Folder / Subproject in CMakeVis** | Opens the selected folder or `CMakeLists.txt` parent directory in CMakeVis. |
| `cmakevis.selectPresetAndOpen` | **CMakeVis: Pick CMake Preset & Open Designer** | Lists non-hidden configure presets from `CMakePresets.json` / `CMakeUserPresets.json`, applies the selection in CMake Tools, and launches CMakeVis. |
| `cmakevis.syncCMakeTools` | **CMakeVis: Refresh CMake Tools from CMakeVis Changes** | Updates the status bar preset badge and invokes `cmake.configure` within VS Code CMake Tools. |

---

## 4. Configuration Settings

Configure any of the following settings in Visual Studio Code **User** or **Workspace** `settings.json`:

| Setting Key | Type & Default | Description |
| --- | --- | --- |
| `cmakevis.executablePath` | `string` (`""`) | Explicit filesystem path to `CMakeVis.exe` (Windows) or `CMakeVis` / `CMakeVis.Linux` (Linux). |
| `cmakevis.passActiveCMakeToolsPreset` | `boolean` (`true`) | Forwards `--preset <name>` from VS Code CMake Tools when launching CMakeVis. |
| `cmakevis.autoSyncCMakeTools` | `boolean` (`true`) | Monitors `**/CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, and `vcpkg.json` and triggers `cmake.configure` automatically when CMake Tools is active (debounced at 600ms). |

Example `settings.json`:
```json
{
  "cmakevis.executablePath": "C:\\Program Files\\CMakeVis\\CMakeVis.exe",
  "cmakevis.passActiveCMakeToolsPreset": true,
  "cmakevis.autoSyncCMakeTools": true
}
```

---

## 5. Bi-Directional CMake Tools Sync

1. Open a repository in Visual Studio Code with **CMake Tools** set to a configure preset such as `windows-clang-debug`.
2. Select **CMakeVis (windows-clang-debug)** in the status bar to launch CMakeVis with `windows-clang-debug` pre-selected in the Preset Designer and Build ribbon.
3. Modify targets, wire library dependencies, adjust compiler flag tokens, or refine preset inheritance, then select **Export CMake** or **Save Presets**.
4. The companion extension detects updated `CMakeLists.txt` or `CMakePresets.json` files on disk (debounced) and automatically refreshes VS Code CMake Tools.
5. From any compiler entry in CMakeVis's **Diagnostics** drawer or any file listed in **Target Information**, select **VS Code** to jump directly to the exact source location via `code -g file:line`.

---

## 6. CMakeVis CLI Arguments

| Flag | Example | Description |
| --- | --- | --- |
| `--open <path>` | `CMakeVis --open "/path/to/workspace"` | Loads the specified CMake workspace directory at startup in place of the empty canvas. |
| `--preset <name>` | `CMakeVis --open "C:\Projects\MyWorkspace" --preset windows-clang-debug` | Activates the designated configure preset immediately after loading the workspace. |
