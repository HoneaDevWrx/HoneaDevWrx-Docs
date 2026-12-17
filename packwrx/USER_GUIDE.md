# PackWrx — User Guide & Technical Reference

**PackWrx** is an open-source (**MIT License**) Pure-Python &amp; PySide6 cross-platform installer framework created by **HoneaDevWrx** (`https://github.com/HoneaDevWrx/PackWrx`).

## Key Capabilities

- **Modern Qt6 Frameless Installer UI:** Replaces legacy wizard dialogs with curated dark presets (`honeadevwrx`, `vibegalaxy`, `cmakevis`, `pkgman`, `ledgerstudio`, `neon_slate`, `midnight_teal`) or custom JSON colors, SVG/ICO icons, and banners.
- **Payloads, Custom Pages & Python Hooks:** Package `.7z` (LZMA2) or `.zip` application archives with custom declarative JSON pages, dependency checks (`command`, `env`, `linux_lib`, `windows_registry`, `python`), and Python `pre_install`, `post_install`, `pre_uninstall`, and `post_uninstall` hooks.
- **Zero-UAC Per-User Installs:** Installs cleanly to per-user folders (`%LOCALAPPDATA%\Programs\<App>` on Windows, `~/.local/share/<app>` on Linux), writes `.hdw-install.json` install receipts, registers Windows Start Menu / Add or Remove Programs or Linux `.desktop` + symlinks, and prunes empty subdirectories cleanly on uninstall.
- **Headless & Silent Automation:** Supports interactive PySide6 wizard mode, `--silent` unattended CLI installs/uninstalls (with `--dir`, `--no-add-to-path`, `--no-launch`), and ANSI terminal fallback over SSH.
- **Built-In Diagnostics & Self-Updates:** Run `packwrx doctor` to verify toolchain dependencies (`PySide6`, `py7zr`, `psutil`, `pydantic`, `PyInstaller`) and `packwrx update check` / `packwrx update install` for HTTPS + SHA-256 verified updates.

## Quickstart Commands

```bash
packwrx doctor
packwrx init --name MyApp --theme honeadevwrx
packwrx validate myapp.packwrx.json
packwrx build myapp.packwrx.json --payload ./dist-archive.7z
packwrx inspect myapp-installer.exe
packwrx update check
packwrx update install
```

## Distribution & Support

- Downloads: [www.honeadevwrx.com/downloads#packwrx](https://www.honeadevwrx.com/downloads#packwrx)
- Source & MIT License: [github.com/HoneaDevWrx/PackWrx](https://github.com/HoneaDevWrx/PackWrx)
- Support: `support@honeadevwrx.com`
