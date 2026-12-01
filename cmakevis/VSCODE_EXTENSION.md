# CMakeVis Companion Extension for VS Code

The **CMakeVis VS Code Extension** (`cmakevis.cmakevis-vscode`, located in [`vscode-extension/`](https://github.com/johonea4/CMakeVis/tree/main/vscode-extension)) integrates **CMakeVis** directly with **Visual Studio Code** and **VS Code CMake Tools** (`ms-vscode.cmake-tools`).

---

## Capabilities

- **CMake Tools Preset Synchronization:** Queries `ms-vscode.cmake-tools` for your active configure preset (`cmake.activeConfigurePresetName` / `cmake.configurePreset`) and launches CMakeVis with `--open <folder> --preset <activePreset>` so both tools configure and build the exact same preset.
- **Status Bar Shortcut:** Displays `$(type-hierarchy-sub) CMakeVis (<activePreset>)` on the left VS Code status bar whenever a workspace contains `CMakeLists.txt` or `CMakePresets.json`.
- **Editor Title Toolbar Action:** Adds a **CMakeVis** icon button to the editor title bar whenever `CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, or `vcpkg.json` is active.
- **Explorer Folder & Manifest Context Menu:** Right-click any folder, `CMakeLists.txt`, or `CMakePresets.json` in the VS Code Explorer and select **CMakeVis: Open Folder / Subproject in CMakeVis**.
- **Interactive Preset Picker:** Select any non-hidden configure preset parsed from `CMakePresets.json` / `CMakeUserPresets.json` (including `"include"` chains), apply it to CMake Tools (`cmake.setConfigurePreset`), and open CMakeVis to that preset in one step.
- **Live Change Watcher:** Watches `**/CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, and `vcpkg.json` so edits exported or saved from CMakeVis can trigger `cmake.configure` in VS Code automatically.

---

## Installation & Running

### Option 1: Launch in VS Code Extension Development Host (`F5`)
1. Open the [CMakeVis](https://github.com/johonea4/CMakeVis) repository in Visual Studio Code.
2. Open the **Run and Debug** panel (`Ctrl+Shift+D`) and choose **`CMakeVis VS Code Extension: Launch Extension Host`**.
3. Press **`F5`** (configured in `.vscode/launch.json` with `--extensionDevelopmentPath=${workspaceFolder}/vscode-extension`).

### Option 2: Package & Install a `.vsix`
From the `vscode-extension` directory:
```powershell
cd vscode-extension
npx @vscode/vsce package
code --install-extension cmakevis-vscode-0.1.0.vsix
```
Or install from VS Code via **Extensions (`Ctrl+Shift+X`) -> `...` -> Install from VSIX...**.

### Executable Discovery
If CMakeVis is not already on your system `PATH` or installed in a standard location (`%LocalAppData%\Programs\CMakeVis\CMakeVis.exe`, `%ProgramFiles%\CMakeVis\CMakeVis.exe`, `/usr/bin/cmakevis`, or companion repo `bin/` outputs), clicking any CMakeVis command will offer a file browser to save the binary path into `cmakevis.executablePath`.

---

## Command Reference

| Command ID | Title | Description |
| --- | --- | --- |
| `cmakevis.openDesigner` | **CMakeVis: Open Visual CMake Designer** | Launches CMakeVis on the workspace root and passes the active CMake Tools configure preset (if enabled). |
| `cmakevis.openFolderInCMakeVis` | **CMakeVis: Open Folder / Subproject in CMakeVis** | Opens the right-clicked folder or parent directory of the selected `CMakeLists.txt` in CMakeVis. |
| `cmakevis.selectPresetAndOpen` | **CMakeVis: Pick CMake Preset & Open Designer** | Displays a Quick Pick of all non-hidden presets from `CMakePresets.json` / `CMakeUserPresets.json`, activates it in CMake Tools, and opens CMakeVis. |
| `cmakevis.syncCMakeTools` | **CMakeVis: Refresh CMake Tools from CMakeVis Changes** | Refreshes the status bar preset badge and runs `cmake.configure` in VS Code CMake Tools. |

---

## Configuration Settings

Add any of the following settings in your VS Code **User** or **Workspace** `settings.json`:

| Setting Key | Type | Default | Description |
| --- | --- | --- | --- |
| `cmakevis.executablePath` | `string` | `""` | Explicit path to `CMakeVis.exe` (Windows) or `CMakeVis` / `CMakeVis.Linux` (Linux). Leave empty for automatic discovery. |
| `cmakevis.passActiveCMakeToolsPreset` | `boolean` | `true` | Passes `--preset <activePreset>` from VS Code CMake Tools when launching CMakeVis. |
| `cmakevis.autoSyncCMakeTools` | `boolean` | `true` | Automatically runs `cmake.configure` in CMake Tools when `CMakeLists.txt`, `CMakePresets.json`, `CMakeUserPresets.json`, or `vcpkg.json` is saved externally by CMakeVis. |

Example `settings.json`:
```json
{
  "cmakevis.executablePath": "C:\\Program Files\\CMakeVis\\CMakeVis.exe",
  "cmakevis.passActiveCMakeToolsPreset": true,
  "cmakevis.autoSyncCMakeTools": true
}
```

---

## CMakeVis CLI Flags (Used by the Extension)

| Flag | Example | Behavior |
| --- | --- | --- |
| `--open <path>` | `CMakeVis --open "D:\repo\myproj"` | Opens the specified root or subproject CMake directory at startup instead of the blank canvas. |
| `--preset <name>` | `CMakeVis --open "D:\repo\myproj" --preset windows-clang-debug` | Selects and activates the named configure preset after loading the workspace. |
| `--self-test` | `CMakeVis --open "D:\repo\myproj" --self-test` | Cycles workspace tabs headlessly and exits with code `0` on success. |
| `--screenshot <png>` | `CMakeVis --open "D:\repo\myproj" --self-test --screenshot out.png` | Exports a rendered PNG snapshot of the dependency graph during `--self-test`. |
