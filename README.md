# HoneaDevWrx Official Documentation & Legal Portal

Static **GitHub Pages** site hosting official documentation hubs, user guides, extension manuals, privacy policies, terms of use, and support resources for applications published by **HoneaDevWrx** (`honeadevwrx@outlook.com`, Thompson's Station, TN, US).

## Portal Architecture

The root hub (`index.html`) is organized by software category:

### Business Apps
- **LedgerStudio** ([`ledgerstudio/`](ledgerstudio/index.html)) — Offline invoicing, tax, job timer, mileage, and `.lsvault` studio for **Android** (`com.honeadevwrx.ledgerstudio`) and **Windows** (`34743JMHonea.LedgerStudio` · Store ID `9N5J73G62VMV`):
  - User Guide: `https://johonea4.github.io/HoneaDevWrx-Docs/ledgerstudio/`
  - Privacy Policy: `https://johonea4.github.io/HoneaDevWrx-Docs/ledgerstudio/privacy-policy.html`
  - Support & FAQ: `https://johonea4.github.io/HoneaDevWrx-Docs/ledgerstudio/support.html`
  - Terms of Use: `https://johonea4.github.io/HoneaDevWrx-Docs/ledgerstudio/terms.html`

### Developer Tools
- **CMakeVis** ([`cmakevis/`](cmakevis/index.html)) — Visual CMake build-system designer, `CMakePresets.json` inheritance designer, pre-flight install previewer, and companion **VS Code Extension** (`cmakevis.cmakevis-vscode`) for **Windows** (`34743JMHonea.CMakeVis`) and **Linux** (`com.honeadevwrx.CMakeVis`):
  - CMakeVis User Guide: `https://johonea4.github.io/HoneaDevWrx-Docs/cmakevis/`
  - VS Code Extension Documentation: `https://johonea4.github.io/HoneaDevWrx-Docs/cmakevis/vscode-extension.html`
  - Support & CLI Reference: `https://johonea4.github.io/HoneaDevWrx-Docs/cmakevis/support.html`
  - Privacy Policy: `https://johonea4.github.io/HoneaDevWrx-Docs/cmakevis/privacy-policy.html`

## Repository Structure
- `index.html` — Main HoneaDevWrx documentation landing page grouped by **Business Apps** and **Developer Tools**
- `privacy-policy.html` — Global HoneaDevWrx privacy policy covering both LedgerStudio and CMakeVis
- `assets/css/styles.css` & `assets/images/` — Shared static CSS stylesheet, studio emblem, and app feature graphics
- `ledgerstudio/` — LedgerStudio documentation, store-compliant privacy policy, support, terms, and Markdown mirrors
- `cmakevis/` — CMakeVis user documentation, VS Code companion extension documentation, CLI reference, privacy policy, and Markdown mirrors
