# HoneaDevWrx Documentation Portal (`docs.honeadevwrx.com`)

Official product user guides, CLI and IDE integration references, troubleshooting FAQs, privacy policies, and terms of use for **HoneaDevWrx** applications.

## Products & Portal Structure

- **Root Hub** ([`index.html`](index.html)) — Documentation overview organized by solution with quick-reference support &amp; legal index, [www.honeadevwrx.com/downloads](https://www.honeadevwrx.com/downloads), and [www.honeadevwrx.com/pricing](https://www.honeadevwrx.com/pricing).
- **Master Product Index** ([`products.html`](products.html)) — Categorized catalog of all HoneaDevWrx product documentation (`AI Development & Private Local AI`, `Developer Tools`, `Business Apps`), targeted by the top-bar **Solutions** navigation menu.
- **Plain-Language Glossary** ([`glossary.html`](glossary.html)) — Friendly definitions of installers, local AI models, offline privacy, workspaces, and licensing terms.
- **Global Privacy Policy** ([`privacy-policy.html`](privacy-policy.html)) — Data handling overview covering LedgerStudio, CMakeVis, PkgMan, PackWrx (MIT), VibeGalaxy, Neural Studio, Paddle Billing, and the HoneaDevWrx License API.

### AI Development & Private Local AI ([www.honeadevwrx.com/products/agentic-ai](https://www.honeadevwrx.com/products/agentic-ai))
- **VibeGalaxy (GUI & CLI)** ([`vibegalaxy/index.html`](vibegalaxy/index.html)) — Virtual AI studio with 4 Workspace Profiles (*Software Development*, *Office & Documents*, *Research & Operations*, *General Workspace*), `.docx` review excerpts, and standalone Interactive CLI (`vibeglxy` / `vibegalaxy`) ([Downloads](https://www.honeadevwrx.com/downloads#vibegalaxy)):
  - User Guide: [`vibegalaxy/index.html`](vibegalaxy/index.html) ([Markdown](vibegalaxy/USER_GUIDE.md))
  - Interactive CLI Guide: [`vibegalaxy/cli.html`](vibegalaxy/cli.html)
  - Changelog: [`vibegalaxy/changelog.html`](vibegalaxy/changelog.html)
  - Support: [`vibegalaxy/support.html`](vibegalaxy/support.html)
  - Privacy & Terms: [`vibegalaxy/privacy-policy.html`](vibegalaxy/privacy-policy.html) · [`vibegalaxy/terms.html`](vibegalaxy/terms.html)
- **Neural Studio (Standard Mode + Advanced Lab, Neural Chat & CLI)** ([`neuralstudio/index.html`](neuralstudio/index.html)) — Private local AI studio with No-GPU low-RAM support, dynamic SSD streaming, one-click helpers, standalone **Neural Chat**, specialist **Advanced Lab**, and `neural` / `nstudio` CLI ([Downloads](https://www.honeadevwrx.com/downloads#neuralstudio)):
  - User Guide: [`neuralstudio/index.html`](neuralstudio/index.html) ([Markdown](neuralstudio/USER_GUIDE.md))
  - Interactive CLI Guide: [`neuralstudio/cli.html`](neuralstudio/cli.html)
  - Changelog: [`neuralstudio/changelog.html`](neuralstudio/changelog.html)
  - Support: [`neuralstudio/support.html`](neuralstudio/support.html)
  - Privacy & Terms: [`neuralstudio/privacy-policy.html`](neuralstudio/privacy-policy.html) · [`neuralstudio/terms.html`](neuralstudio/terms.html)

### Developer Tools ([www.honeadevwrx.com/products/dev-tools](https://www.honeadevwrx.com/products/dev-tools))
- **CMakeVis** ([`cmakevis/index.html`](cmakevis/index.html)) — Visual CMake build-system designer and VS Code companion extension ([Downloads](https://www.honeadevwrx.com/downloads#cmakevis)):
  - User Guide: [`cmakevis/index.html`](cmakevis/index.html) ([Markdown](cmakevis/USER_GUIDE.md)) · VS Code Guide: [`cmakevis/vscode-extension.html`](cmakevis/vscode-extension.html) ([Markdown](cmakevis/VSCODE_EXTENSION.md))
  - Changelog: [`cmakevis/changelog.html`](cmakevis/changelog.html) · Support: [`cmakevis/support.html`](cmakevis/support.html)
  - Privacy & Terms: [`cmakevis/privacy-policy.html`](cmakevis/privacy-policy.html) · [`cmakevis/terms.html`](cmakevis/terms.html)
- **PkgMan** ([`pkgman/index.html`](pkgman/index.html)) — Free Universal Package Manager for Windows and Linux ([Downloads](https://www.honeadevwrx.com/downloads#pkgman)):
  - User Guide: [`pkgman/index.html`](pkgman/index.html) ([Markdown](pkgman/USER_GUIDE.md))
  - Changelog: [`pkgman/changelog.html`](pkgman/changelog.html) · Support: [`pkgman/support.html`](pkgman/support.html)
  - Privacy & Terms: [`pkgman/privacy-policy.html`](pkgman/privacy-policy.html) · [`pkgman/terms.html`](pkgman/terms.html)
- **PackWrx** ([`packwrx/index.html`](packwrx/index.html)) — Free, open-source (**MIT License**) cross-platform installer framework (`HoneaDevWrx/PackWrx`) ([Downloads](https://www.honeadevwrx.com/downloads#packwrx)):
  - User Guide: [`packwrx/index.html`](packwrx/index.html) ([Markdown](packwrx/USER_GUIDE.md))
  - Changelog: [`packwrx/changelog.html`](packwrx/changelog.html) · Support: [`packwrx/support.html`](packwrx/support.html)
  - Privacy & MIT License: [`packwrx/privacy-policy.html`](packwrx/privacy-policy.html) · [`packwrx/terms.html`](packwrx/terms.html)

### Business Apps ([www.honeadevwrx.com/products/business](https://www.honeadevwrx.com/products/business))
- **LedgerStudio** ([`ledgerstudio/index.html`](ledgerstudio/index.html)) — Offline client CRM, invoicing, job timer, expense, mileage, and P&amp;L reporting app for Windows 10/11 (Microsoft Store — Coming Soon) and Android (Google Play — Coming Soon):
  - User Guide: [`ledgerstudio/index.html`](ledgerstudio/index.html) ([Markdown](ledgerstudio/USER_GUIDE.md))
  - Changelog: [`ledgerstudio/changelog.html`](ledgerstudio/changelog.html) · Support: [`ledgerstudio/support.html`](ledgerstudio/support.html)
  - Privacy & Terms: [`ledgerstudio/privacy-policy.html`](ledgerstudio/privacy-policy.html) ([Markdown](ledgerstudio/PRIVACY_POLICY.md)) · [`ledgerstudio/terms.html`](ledgerstudio/terms.html)

## Verification & Asset Sync

```bash
node scripts/sync_and_verify.mjs --sync-site
```

This zero-dependency script syncs `assets/images/*` into `../honeadevwrx-site/public/images/*` and verifies all local HTML links, anchors, glossary links, SHA-256 asset parity, and orphan checks.

## Contact

For product support, licensing, or privacy inquiries, contact `support@honeadevwrx.com`.
