# PackWrx — User Guide & Technical Reference

**PackWrx** is an open-source (**MIT License**) Pure-Python & PySide6 cross-platform **Online & Offline** installer framework created by **HoneaDevWrx** (`https://github.com/HoneaDevWrx/PackWrx`).

## Key Capabilities

- **Modern Qt6 Frameless Installer UI:** Curated dark and light presets (`honeadevwrx`, `vibegalaxy`, `vibegalaxy-cli`, `cmakevis`, `pkgman`, `obsidian-dark`, `daylight-light`) plus custom JSON colors, SVG/ICO icons, banners, and declarative custom pages.
- **Per-User or Global Scope with UAC / `pkexec`:** Configure Per-User zero-UAC destinations (`%LOCALAPPDATA%\Programs\<App>`, `~/.local/share/<app>`) or Global All-Users system installations (`%ProgramFiles%\<App>`, `/opt/<app>`) with automatic Windows UAC elevation or Linux `pkexec`/`sudo` relaunch and handoff.
- **Online & Offline Installers:** Build bundled Offline installers (`--archive` / `--source-dir`) or thin Online installers (`--online`) supporting `https`/`http`/`url`, `azure_blob`, `aws_s3`, `ftp`/`ftps`, and `sftp` with build-time sealed access keys (`credentials.seal` / Win32 DPAPI / POSIX AEAD) or user-prompted username/password authentication.
- **Existing Installation Detection & Atomic Replacement:** Detects prior installs across receipts, default directories, Windows ARP registries, and Linux indexes; informs the user that old packages must be removed and replaced; stages extraction atomically and rolls back automatically on failure.
- **Managed Periodic Update Scheduler:** Registers Windows Task Scheduler tasks or Linux `systemd` timers / cron entries alongside `uninstall` / `packwrx-updater` to check for app & component package updates periodically with SHA-256 verification.
- **Headless & Silent Automation:** Full `--silent`, `--scope`, `--replace-existing`, `--remote-user`, `--remote-pass-env`, `--headless` SSH ANSI mode, and Python `before_install`, `after_extract`, `after_install`, `before_uninstall`, `after_uninstall` hooks.

## Quickstart Commands

```bash
packwrx doctor
packwrx init
packwrx validate myapp.packwrx.json
packwrx archive ./dist ./myapp-1.0.0.7z --format 7z
packwrx build myapp.packwrx.json --archive ./myapp-1.0.0.7z
packwrx build myapp.packwrx.json --online
packwrx repo-manifest ./dist --version 1.0.0 --format packwrx
packwrx update check
packwrx update install
```

## Distribution & Support

- Online & Offline Installers: [www.honeadevwrx.com/downloads#packwrx](https://www.honeadevwrx.com/downloads#packwrx)
- Source & MIT License: [github.com/HoneaDevWrx/PackWrx](https://github.com/HoneaDevWrx/PackWrx)
- Support: `support@honeadevwrx.com`
