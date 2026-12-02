# CMakeVis Companion Extension for Visual Studio Code

The **CMakeVis VS Code Extension** (located in the `vscode-extension/` directory of the CMakeVis distribution) integrates **CMakeVis** directly with **Visual Studio Code** and **VS Code CMake Tools** (`ms-vscode.cmake-tools`).

---

## Capabilities

- **CMake Tools Preset Synchronization:** Queries `ms-vscode.cmake-tools` for the active configure preset (`cmake.activeConfigurePresetName` / `cmake.configurePreset`) and launches CMakeVis with `--open <folder> --preset <activePreset>` so both environments configure and build the identical preset.
- **Status Bar Shortcut:** Displays `$(type-hierarchy-sub) CMakeVis (<activePreset>)` in the lower-left VS Code status bar whenever a workspace contains `CMakeLists.txt` or `CMakePresets.json`.
- **Editor Title Toolbar Action:** Adds a **CMakeVis** launch action to the editor title bar whenever `CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, or `vcpkg.json` is active.
- **Explorer Folder & Manifest Context Menu:** Right-click any folder, `CMakeLists.txt`, or `CMakePresets.json` in the VS Code Explorer and select **CMakeVis: Open Folder / Subproject in CMakeVis**.
- **Interactive Preset Picker:** Lists non-hidden configure presets parsed from `CMakePresets.json` / `CMakeUserPresets.json` (including `"include"` chains), applies the selection to CMake Tools (`cmake.setConfigurePreset`), and opens CMakeVis directly to that preset.
- **Workspace Change Watcher:** Monitors `**/CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, and `vcpkg.json` (600ms debounce) so edits exported or saved from CMakeVis trigger `cmake.configure` in VS Code automatically.

---

## Installation & Execution

### Option 1: Launch in VS Code Extension Development Host (`F5`)
1. Open the CMakeVis distribution workspace in Visual Studio Code.
2. Open the **Run and Debug** panel (`Ctrl+Shift+D`) and select **`CMakeVis VS Code Extension: Launch Extension Host`**.
3. Press **`F5`** (configured in `.vscode/launch.json` with `--extensionDevelopmentPath=${workspaceFolder}/vscode-extension`).

### Option 2: Package & Install a `.vsix`
From the `vscode-extension/` directory:
```powershell
cd vscode-extension
npx @vscode/vsce package
code --install-extension cmakevis-vscode-0.1.0.vsix
```
Alternatively, install within Visual Studio Code via **Extensions (`Ctrl+Shift+X`) -> `...` -> Install from VSIX...**.

### Executable Discovery
If CMakeVis is not present on the system `PATH` or installed in a standard directory (`%LocalAppData%\Programs\CMakeVis\CMakeVis.exe`, `%ProgramFiles%\CMakeVis\CMakeVis.exe`, `/usr/bin/cmakevis`, or companion build outputs), invoking any CMakeVis command opens a native file selector to store the executable path in `cmakevis.executablePath`.

---

## Command Reference

| Command Identifier | Title | Description |
| --- | --- | --- |
| `cmakevis.openDesigner` | **CMakeVis: Open Visual CMake Designer** | Launches CMakeVis on the workspace root and forwards the active CMake Tools configure preset when enabled. |
| `cmakevis.openFolderInCMakeVis` | **CMakeVis: Open Folder / Subproject in CMakeVis** | Opens the selected folder or parent directory of the selected `CMakeLists.txt` in CMakeVis. |
| `cmakevis.selectPresetAndOpen` | **CMakeVis: Pick CMake Preset & Open Designer** | Displays a Quick Pick list of non-hidden presets from `CMakePresets.json` / `CMakeUserPresets.json`, activates the selection in CMake Tools, and launches CMakeVis. |
| `cmakevis.syncCMakeTools` | **CMakeVis: Refresh CMake Tools from CMakeVis Changes** | Refreshes the status bar preset badge and executes `cmake.configure` in VS Code CMake Tools. |

---

## Configuration Settings

Configure any of the following settings in Visual Studio Code **User** or **Workspace** `settings.json`:

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `cmakevis.executablePath` | `string` | `""` | Explicit path to `CMakeVis.exe` (Windows) or `CMakeVis` / `CMakeVis.Linux` (Linux). Leave empty for automatic discovery. |
| `cmakevis.passActiveCMakeToolsPreset` | `boolean` | `true` | Forwards `--preset <activePreset>` from VS Code CMake Tools when launching CMakeVis. |
| `cmakevis.autoSyncCMakeTools` | `boolean` | `true` | Automatically invokes `cmake.configure` in CMake Tools when `CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, or `vcpkg.json` is saved externally by CMakeVis. |

Example `settings.json`:
```json
{
  "cmakevis.executablePath": "C:\\Program Files\\CMakeVis\\CMakeVis.exe",
  "cmakevis.passActiveCMakeToolsPreset": true,
  "cmakevis.autoSyncCMakeTools": true
}
```

---

## CMakeVis CLI Arguments

| Flag | Example | Behavior |
| --- | --- | --- |
| `--open <path>` | `CMakeVis --open "/path/to/workspace"` | Opens the designated root or subproject CMake directory at startup instead of the empty canvas. |
| `--preset <name>` | `CMakeVis --open "C:\Projects\MyWorkspace" --preset windows-clang-debug` | Selects and activates the specified configure preset after loading the workspace. |
| `--self-test` | `CMakeVis --open "/path/to/workspace" --self-test` | Cycles across all six workspace tabs headlessly and exits with code `0` upon success. |
| `--self-test --screenshot <png>` | `CMakeVis --open "/path/to/workspace" --self-test --screenshot out.png` | Pairs with `--self-test` to export a rendered `1400x900` PNG snapshot of the dependency graph canvas before exiting. |
