# PackWrx — User Guide & Technical Reference

**Software Development Tools • PackWrx (MIT Open Source)**

**PackWrx** is a modern cross-platform Online & Offline installer builder released under the permissive **MIT License** by **HoneaDevWrx** (`https://github.com/HoneaDevWrx/PackWrx`). Package payloads, SVG/ICO branding, custom JSON wizard pages, multi-component selection, dependency probes, UAC/global scope configuration, remote repository transports (HTTPS, Azure Blob, AWS S3, FTP/FTPS, SFTP), automatic integrity-verified updates, and Python hooks into single-file Windows (`.exe`) and Linux (`.run`) installers.

> **5-Minute Quick Start:** `packwrx init ./my-app` → edit `packwrx.json` → `packwrx validate` → `packwrx preview` → `packwrx build`. See [Plain-Language Glossary](../glossary.html) and [changelog.html](changelog.html).

![PackWrx Self-Installer Welcome](../assets/images/packwrx-welcome.png)

---

## Contents

1. [Installing PackWrx (Windows, Linux & Python)](#1-installing-packwrx-windows-linux--python)
2. [CLI Commands, Multi-Component & Online Repos](#2-cli-commands-multi-component--online-repos)
3. [Curated Theme Presets, Manifest Example, Custom Pages & Python Hooks](#3-curated-theme-presets-manifest-example-custom-pages--python-hooks)
4. [Scope, Replacement & Maintenance Tool](#4-scope-replacement-maintenance-tool--clean-uninstall)
5. [Automatic Updates & Framework Self-Update](#5-automatic-updates--installer-framework-self-update)

---

## 1. Installing PackWrx (Windows, Linux & Python)

| Distribution Channel | Package Format & Notes | Default Destination / Binary |
| :--- | :--- | :--- |
| **Windows 10/11 (Online & Offline Installers)** | PackWrx setup executables (`PackWrx-Online-Setup-*-win-x64.exe` & `PackWrx-Setup-*-win-x64.exe`) built by PackWrx itself. Support Per-User (no UAC) or Global (`Program Files` + UAC) scope, User/Machine `PATH` (`bin/`), ARP uninstall entry, existing-install replacement, and automatic integrity-verified updates. | `%LOCALAPPDATA%\Programs\PackWrx` (Per-User) / `%ProgramFiles%\PackWrx` (Global) |
| **Linux (Online & Offline `.run` Installers)** | Single-file installers (`chmod +x packwrx-*installer-*-linux-x64.run && ./packwrx-*installer-*-linux-x64.run`) supporting Per-User or Global (`/opt/packwrx` + `pkexec`/`sudo`) installation. | `~/.local/share/packwrx` & `~/.local/bin/packwrx` (Per-User) / `/opt/packwrx` & `/usr/local/bin/packwrx` (Global) |
| **Python Package (Source / CI)** | Install directly into any Python 3.11+ virtualenv from the public MIT repository: `pip install git+https://github.com/HoneaDevWrx/PackWrx.git` (add `[sftp]` for optional SFTP support). | `packwrx` console entrypoint |

![PackWrx Install Scope & Options](../assets/images/packwrx-options.png)

---

## 2. CLI Commands, Multi-Component & Online Repos

| Command | Purpose |
| :--- | :--- |
| `packwrx doctor` | Prints PackWrx version, Python runtime path, and checks required packaging dependencies and active install metadata. |
| `packwrx init ./my-app` | Scaffolds a starter `packwrx.json` manifest cleanly inside the target folder. |
| `packwrx validate manifest.packwrx.json` | Validates the declarative JSON schema, artwork paths, theme overrides, and dependency probe definitions before packaging. |
| `packwrx preview <manifest.packwrx.json>` | Opens a live interactive preview of the installer wizard UI (theme, branding, custom pages, and component options) without installing any files. |
| `packwrx archive <src> <out.7z>` | Packs a staged directory into an internal `.7z` or `.zip` payload archive and prints byte size and integrity checksum. |
| `packwrx build manifest.packwrx.json [--archive a.7z \| --online]` | Packages an Offline installer (`--archive` / `--source-dir`) or a thin Online installer (`--online`) as a single-file Windows `.exe` or Linux `.run` executable (with `--scope` and `--allow-scope-selection` overrides). |
| `packwrx repo-manifest <assets_dir> --version <ver>` | Generates an integrity-verified `latest.json` repository manifest (including `packwrxVersion` for installer framework self-updates) for Online installers and periodic updaters. |
| `packwrx update check` / `install` | Queries the public HTTPS release feed, compares release version tags, downloads the platform asset, verifies integrity automatically, and stages an in-place upgrade. |

### Multi-Component Installers & Runtime Selection Flags

Add an optional `packages` array in your `*.packwrx.json` manifest to let users choose which components to install (for example, Desktop App, CLI tool, or optional extras) using `id`, `name`, `description`, `default_selected`, `required`, and `archive_path` / `remote_path` entries. At runtime, built installers expose:

- `--list-components` — Prints the product component catalog and exits.
- `--components <ids>` — Selects components (`all`, `default`, `minimal`, `none`, or comma-separated IDs; repeatable).
- `--skip-components <ids>` — Excludes specific optional components (repeatable).
- `--headless` / `--tui` — Runs an interactive terminal installer without a GUI (ideal for SSH and servers).
- `--maintenance` / `--modify-components` — Opens the installed Maintenance Tool (optionally jumping to component selection via `--view updates|components|uninstall`).
- `--update-framework-only` / `--apply-framework-update` — Updates only the installed PackWrx Maintenance Tool / updater helper in place when a newer `packwrxVersion` is published.
- `--remote-user <user>` & `--remote-pass-env <var>` — Supplies username and password environment variable for authenticated online repositories during unattended runs.

### Online Installer Providers & Credential Handling

- **Supported Transports:** Configure `online.provider` as `https` / `http` / `url`, `azure_blob`, `aws_s3`, `ftp`, `ftps` (TLS >= 1.2 + `PROT P`), or `sftp` (with optional `host_key_sha256` pinning).
- **Built-In Protected Keys or User Prompt:** Embed read-only keys at build time via `${ENV_VAR}` placeholders (sealed inside the bundle and stripped from installed JSON; runtime secrets are stored locally using your operating system's credential protection), or set `auth.require_user_prompt: true` to prompt for username/password with live **Test Connection** verification before installing.

---

## 3. Curated Theme Presets, Manifest Example, Custom Pages & Python Hooks

Set `"theme": { "preset": "..." }` in your `*.packwrx.json` manifest to adopt any curated theme preset (`honeadevwrx`, `vibegalaxy`, `vibegalaxy-cli`, `neuralstudio`, `cmakevis`, `pkgman`, `obsidian-dark`, or `daylight-light`), or customize accent colors, surface tones, SVG/ICO icons, bespoke hero banners (`branding.hero_banner` rendered at aspect-preserving 2x HiDPI), and custom wizard pages directly in JSON. All checkboxes, radio buttons, and dropdown chevrons are rendered as crisp anti-aliased vector controls via `PackWrxStyle`.

### Minimal `*.packwrx.json` Example

```json
{
  "schema_version": 1,
  "app": {
    "id": "my-tool",
    "name": "MyTool",
    "version": "1.0.0",
    "publisher": "Example Org"
  },
  "payload": {
    "source_dir": "./dist",
    "main_executable": "MyTool.exe",
    "linux_executable": "mytool"
  },
  "packages": [
    { "id": "app", "name": "Desktop App", "required": true, "default_selected": true },
    { "id": "cli", "name": "CLI Tools", "default_selected": true }
  ],
  "theme": { "preset": "obsidian-dark" },
  "hooks": { "script": "hooks/my_hooks.py" }
}
```

### Minimal Python Hook Snippet (`hooks/my_hooks.py`)

```python
from packwrx.engine.hooks import InstallContext, PackWrxHooks

class MyToolHooks(PackWrxHooks):
    def before_install(self, ctx: InstallContext) -> None:
        ctx.log("Preparing environment before extraction...")

    def after_extract(self, ctx: InstallContext) -> None:
        ctx.log(f"Extracted {len(ctx.installed_files)} files into {ctx.install_dir}")

    def after_install(self, ctx: InstallContext) -> None:
        ctx.log("Post-install configuration complete.")
```

### Supported Dependency Probes & Hook Lifecycle

- **Pre-Install Dependency Checks:** Declare `command` (e.g., `git`, `cmake`), `env`, `linux_lib`, `windows_registry`, or `python` checks with required/recommended severity and helpful remediation hints.
- **Python Hooks Module:** Reference a local `hooks/*.py` script exporting `before_install(ctx)`, `after_extract(ctx)`, `after_install(ctx)`, `before_uninstall(ctx)`, or `after_uninstall(ctx)` (plus optional `check_dependencies` / `build_custom_pages`) with access to selected custom page options and destination path.
- **Headless & Silent Execution:** Every PackWrx installer supports `--silent --dir <path> --no-launch --no-add-to-path` for automated CI smoke tests and unattended enterprise installs.

---

## 4. Scope, Replacement, Maintenance Tool & Clean Uninstall

- **Per-User or Global UAC / Polkit Elevation:** Choose Per-User installs (no UAC prompt) or Global System installs (`Program Files` / `HKLM` / System PATH on Windows via UAC `runas`; `/opt` / `/usr/local/bin` / `/etc/profile.d` on Linux via `pkexec`/`sudo`) configured in the manifest or interactively.
- **Existing Installation Detection & Atomic Replacement:** Before extracting files, PackWrx checks existing receipts, OS registries/indexes, and default destinations, notifies you that old packages must be removed and replaced with the new version (`replace_existing_policy`), stages extraction safely, backs up prior files, and rolls back automatically on failure.
- **Built-In Maintenance Tool:** Online-enabled GUI apps register a Windows *Modify* action (*Settings → Apps → Installed apps → Modify*) and a Start Menu **&lt;App&gt; Maintenance** shortcut (Linux: `uninstall --maintenance`). Users can check for updates, add or remove installed components (backed by per-component `componentFiles` tracking), or uninstall cleanly.
- **Structured `.hdw-install.json` Receipts & Clean Uninstall:** Records app ID, version, scope (`user`/`machine`), install mode (`offline-bundled`/`online`/`offline`/`offline-fallback`), updater/scheduler metadata, installed files, `componentFiles`, symlinks, and shortcuts so uninstallers remove scheduler tasks, PATH entries, desktop files, and empty directories cleanly.

---

## 5. Automatic Updates & Installer Framework Self-Update

When built with `online.enabled` and `online.auto_update`, PackWrx installs a unified Maintenance Tool / updater runtime (`uninstall.exe` / `uninstall` when `uninstaller.mode = "gui"`, or headless `packwrx-updater` when `uninstaller.mode` is `"script"` or `"none"`) and registers a background check schedule (Windows Task Scheduler or Linux `systemd` user/system timers with cron fallback). Background Windows update checks run silently with no command prompt window (windowed helper binary plus `CREATE_NO_WINDOW` subprocess handling).

When a release publishes a newer `packwrxVersion` in `latest.json` than the installed helper, the Maintenance Tool displays an **Installer Framework Update** callout with an **Update Maintenance Tool & Restart** action. Triggering it (or passing `--update-framework-only`) fetches the newer online installer, verifies integrity, atomically replaces the installed helper binaries in place, and restarts before updating application components. Standalone PackWrx installs also support `packwrx update check` and `packwrx update install`.

![PackWrx Maintenance Tool](../assets/images/packwrx-maintenance.png)

---

## Distribution & Support

- Online & Offline Installers: [www.honeadevwrx.com/downloads#packwrx](https://www.honeadevwrx.com/downloads#packwrx)
- Source & MIT License: [github.com/HoneaDevWrx/PackWrx](https://github.com/HoneaDevWrx/PackWrx)
- Support: `support@honeadevwrx.com`
