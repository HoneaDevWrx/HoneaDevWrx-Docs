# HoneaDevWrx Documentation Portal (`docs.honeadevwrx.com`)

Official product user guides, CLI and IDE integration references, troubleshooting FAQs, privacy policies, and terms of use for **HoneaDevWrx** applications.

## Products & Portal Structure

- **Root Hub** ([`index.html`](index.html)) — Documentation overview organized by category with quick-reference support &amp; legal index, [www.honeadevwrx.com/downloads](https://www.honeadevwrx.com/downloads), and [www.honeadevwrx.com/pricing](https://www.honeadevwrx.com/pricing).
- **Master Product Index** ([`products.html`](products.html)) — Categorized catalog of all HoneaDevWrx product documentation (`Business Applications`, `Software Development Tools`, `Agentic AI Tools`), targeted by the top-bar **Products** navigation menu.
- **Global Privacy Policy** ([`privacy-policy.html`](privacy-policy.html)) — Data handling overview covering LedgerStudio, CMakeVis, PkgMan, PackWrx (MIT), VibeGalaxy, Neural Studio, Paddle Billing, and the HoneaDevWrx License API.

### Business Applications ([www.honeadevwrx.com/products/business](https://www.honeadevwrx.com/products/business))
- **LedgerStudio** ([`ledgerstudio/index.html`](ledgerstudio/index.html)) — Offline client CRM, invoicing, job timer, expense, mileage, and P&L reporting application for Android and Windows 10/11 (Storefront-only via Microsoft Store and Google Play):
  - User Guide & Reference: [`ledgerstudio/index.html`](ledgerstudio/index.html) ([Markdown](ledgerstudio/USER_GUIDE.md))
  - Privacy Policy: [`ledgerstudio/privacy-policy.html`](ledgerstudio/privacy-policy.html) ([Markdown](ledgerstudio/PRIVACY_POLICY.md))
  - Support & FAQ: [`ledgerstudio/support.html`](ledgerstudio/support.html)
  - Terms of Use: [`ledgerstudio/terms.html`](ledgerstudio/terms.html)

### Software Development Tools ([www.honeadevwrx.com/products/dev-tools](https://www.honeadevwrx.com/products/dev-tools))
- **CMakeVis** ([`cmakevis/index.html`](cmakevis/index.html)) — Visual CMake build-system designer and VS Code companion extension for Windows 10/11 and Linux ([Downloads](https://www.honeadevwrx.com/downloads#cmakevis)):
  - User Guide & Reference: [`cmakevis/index.html`](cmakevis/index.html) ([Markdown](cmakevis/USER_GUIDE.md))
  - VS Code Companion Extension Guide: [`cmakevis/vscode-extension.html`](cmakevis/vscode-extension.html) ([Markdown](cmakevis/VSCODE_EXTENSION.md))
  - Support & CLI Reference: [`cmakevis/support.html`](cmakevis/support.html)
  - Privacy Policy: [`cmakevis/privacy-policy.html`](cmakevis/privacy-policy.html)
  - Terms of Use: [`cmakevis/terms.html`](cmakevis/terms.html)
- **PkgMan** ([`pkgman/index.html`](pkgman/index.html)) — 100% Free Universal Package Manager for Windows 10/11 (MSIX, PackWrx Online/Offline `.exe`) and Linux (GTK4 PackWrx Online/Offline `.run`) (`vcpkg`, `Conan`, `pip`, `NuGet`, `winget`, `apt`, `yum`) ([Downloads](https://www.honeadevwrx.com/downloads#pkgman)):
  - User Guide & Reference: [`pkgman/index.html`](pkgman/index.html) ([Markdown](pkgman/USER_GUIDE.md))
  - Support & CLI Reference: [`pkgman/support.html`](pkgman/support.html)
  - Privacy Policy: [`pkgman/privacy-policy.html`](pkgman/privacy-policy.html)
  - Terms of Use: [`pkgman/terms.html`](pkgman/terms.html)
- **PackWrx** ([`packwrx/index.html`](packwrx/index.html)) — Free & Open Source (**MIT License**) Pure-Python & PySide6 cross-platform installer framework (`HoneaDevWrx/PackWrx`) building Online & Offline Windows (`.exe`) and Linux (`.run`) installers with UAC/global scope and managed periodic updates ([Downloads](https://www.honeadevwrx.com/downloads#packwrx)):
  - User Guide & Reference: [`packwrx/index.html`](packwrx/index.html) ([Markdown](packwrx/USER_GUIDE.md))
  - Support & CLI Reference: [`packwrx/support.html`](packwrx/support.html)
  - Privacy Policy: [`packwrx/privacy-policy.html`](packwrx/privacy-policy.html)
  - MIT License & Terms: [`packwrx/terms.html`](packwrx/terms.html)

### Agentic AI Tools ([www.honeadevwrx.com/products/agentic-ai](https://www.honeadevwrx.com/products/agentic-ai))
- **VibeGalaxy (GUI & CLI)** ([`vibegalaxy/index.html`](vibegalaxy/index.html)) — Virtual AI software development studio for Windows 10/11 (WinUI 3 / MSIX / PackWrx Online & Offline `.exe`) and Linux (GTK4 PackWrx Online & Offline `.run`) plus standalone Interactive CLI (`vibeglxy` / `vibegalaxy`) ([Downloads](https://www.honeadevwrx.com/downloads#vibegalaxy)):
  - Studio GUI User Guide & Reference: [`vibegalaxy/index.html`](vibegalaxy/index.html)
  - Interactive CLI Guide & Command Reference: [`vibegalaxy/cli.html`](vibegalaxy/cli.html)
  - Support & Troubleshooting: [`vibegalaxy/support.html`](vibegalaxy/support.html)
  - Privacy Policy: [`vibegalaxy/privacy-policy.html`](vibegalaxy/privacy-policy.html)
  - Terms of Use: [`vibegalaxy/terms.html`](vibegalaxy/terms.html)
- **Neural Studio (GUI & CLI)** ([`neuralstudio/index.html`](neuralstudio/index.html)) — Local-first AI model engineering workbench built on a pure C++20 `neural-engine` (`llama.cpp` / `ggml`) with a 5-level SkiaSharp canvas and interactive `neural` / `nstudio` CLI agent (zero Python, zero telemetry, 1 license unlocks both GUI & CLI):
  - Studio User Guide & Reference: [`neuralstudio/index.html`](neuralstudio/index.html) ([Markdown](neuralstudio/USER_GUIDE.md))
  - Interactive CLI Guide & Command Reference: [`neuralstudio/cli.html`](neuralstudio/cli.html)
  - Support & Troubleshooting: [`neuralstudio/support.html`](neuralstudio/support.html)
  - Privacy Policy: [`neuralstudio/privacy-policy.html`](neuralstudio/privacy-policy.html)
  - Terms of Use: [`neuralstudio/terms.html`](neuralstudio/terms.html)

## Repository Layout

- `index.html` — Documentation portal overview
- `products.html` — Categorized master product documentation index (`Business Applications`, `Software Development Tools`, `Agentic AI Tools`)
- `privacy-policy.html` — Global privacy policy
- `assets/css/styles.css` — Shared dark-theme documentation stylesheet
- `assets/images/` — Brand mark, product icons (`vibegalaxy-icon.svg`, `neuralstudio-icon.svg`, `cmakevis-icon.svg`, `pkgman-icon.svg`, `packwrx-icon.svg`, `ledgerstudio-icon.png`), and screenshots (`packwrx-*.png`, `vibegalaxy-cli-*.png`, studio & app UI captures)
- `vibegalaxy/`, `neuralstudio/`, `cmakevis/`, `pkgman/`, `packwrx/`, `ledgerstudio/` — Product guides, support pages, privacy policies, and terms of use / MIT license

## Getting Started: Preview, Build & Publish

This portal is pure static HTML5 and CSS served verbatim by GitHub Pages (`.nojekyll`, `CNAME` → `docs.honeadevwrx.com`) — no bundler or build step is required.

### How to Run & Preview Locally
```powershell
# Option A: Python built-in HTTP server
python -m http.server 8080

# Option B: Node.js static server (PowerShell 5.1: use npx.cmd)
npx.cmd serve -l 8080 .
```
Open `http://localhost:8080` in a browser to verify pages, CSS, and relative asset paths.

### Exporting & Verifying Package for Publishing
- GitHub Pages publishes directly from the repository root on pushes to `main` (preserving `.nojekyll` and `CNAME`).
- Before committing, check that all referenced image files under `assets/images/` exist and relative links between product guides resolve cleanly.

## Developer Reference (`DevDocs`)

- [HoneaDevWrx/DevDocs — HoneaDevWrx-Docs](https://github.com/HoneaDevWrx/DevDocs/tree/main/HoneaDevWrx-Docs)
- [HoneaDevWrx/DevDocs Repository](https://github.com/HoneaDevWrx/DevDocs)

## Contact

For product support, licensing, or privacy inquiries, contact `support@honeadevwrx.com`.
