# PkgMan — User Guide & Technical Reference

**Software Development Tools • PkgMan • 100% Free**

**PkgMan (Universal Package Manager)** is a free, local desktop application for **Windows 10/11** and **Linux** published by **HoneaDevWrx**. It unifies `vcpkg`, `Conan`, `pip`, `NuGet`, `winget`, `apt`, and `yum`/`dnf` inside one modern dark/light workspace with isolated app-managed directories, CMake toolchain bundle exports, zero telemetry, and no accounts required.

> **Glossary & Changelog:** See [Plain-Language Glossary](../glossary.html) and [changelog.html](changelog.html).

> **Pricing & Licensing — 100% Free:** PkgMan is completely free for personal, educational, open-source, and commercial use with no accounts, subscriptions, or license keys required.

---

## Contents

1. [Installation, Quick Start & Local Storage](#1-installation-quick-start--local-storage)
2. [Three-Mode Onboarding vs. Host System Only](#2-three-mode-onboarding-vs-host-system-only)
3. [Supported Package Managers & Project Scoping](#3-supported-package-managers--project-scoping)
4. [Multi-Variant C++ Workflows & Explicit Elevation Consent](#4-multi-variant-c-workflows--explicit-elevation-consent)
5. [Selective Dependency Exports & CMake Toolchain Bundles](#5-selective-dependency-exports--cmake-toolchain-bundles)
6. [Modern Dark/Light Theme, Shortcuts & CLI Flags](#6-modern-darklight-theme-shortcuts--cli-flags)

---

## 1. Installation, Quick Start & Local Storage

Download the latest official release directly from [www.honeadevwrx.com/downloads#pkgman](https://www.honeadevwrx.com/downloads#pkgman):

- **Windows 10/11 (x64):** Install the **Microsoft Store package (Coming Soon)** or run the Online or Offline installer (`PkgMan-Online-Setup-<version>-win-x64.exe` / `PkgMan-Setup-<version>-win-x64.exe`, supporting Per-User or Global UAC scope and existing-install replacement).
- **Linux (x64):** Run the Online or Offline installer (`chmod +x pkgman-*installer-<version>-linux-x64.run && ./pkgman-*installer-<version>-linux-x64.run`) for Per-User or Global (`/opt/pkgman` + `pkexec`/`sudo`) installation, XDG menu integration, and CLI symlinks.
- **Automatic Integrity-Verified Updates:** Direct Windows (`.exe`) and Linux (`.run`) installs schedule automatic periodic update checks and support the top-bar **Check Updates** button, replacing old packages cleanly after verifying download integrity. Microsoft Store package installations (Coming Soon) defer automatically to Microsoft Store updates.
- **Local Database:** PkgMan persists your registered manager instances, build logs, and theme preferences locally in `%LOCALAPPDATA%\HoneaDevWrx\PkgMan\pkgman.db` on Windows (and under `~/.local/share/HoneaDevWrx/PkgMan/pkgman.db` on Linux).

### Quick Start: Install Your First Package

1. **Add a Package Manager:** Click **+ Add Package Manager** and choose **Existing Global** to detect installed tools, **Custom Path** for a specific root, or **App-Managed Dir** to bootstrap an isolated toolchain automatically.
2. **Search & Install:** Select your manager in the sidebar, open **Search & Install**, find a package (for example `fmt` in `vcpkg` or `requests` in `pip`), configure any optional features/variants, and click **Install**.
3. **Export for Your Project (Optional):** Check installed packages (or click **+ Export** from search results) and generate ready-to-use manifests or a 4-file **CMake Toolchain Bundle** straight into your repository.

---

## 2. Three-Mode Onboarding vs. Host System Only

![PkgMan Add Package Manager](../assets/images/pkgman-add-manager.png)

When clicking **+ Add Package Manager**, PkgMan separates cross-project developer toolchains that support isolation from operating-system package managers:

| Onboarding Mode | Applicable Managers | How It Works |
| :--- | :--- | :--- |
| **Existing Global** | `vcpkg`, `Conan`, `pip`, `NuGet` | Auto-detects installations on your workstation via `VCPKG_ROOT`, Visual Studio / `vswhere`, `CONAN_HOME`, `VIRTUAL_ENV`, `py -0p`, `DOTNET_ROOT`, and `PATH`. |
| **Custom Path** | `vcpkg`, `Conan`, `pip`, `NuGet` | Browse to a specific repository root, virtual environment, or executable path (validates path safety and surfaces warnings for whitespace-heavy C++ tool paths). |
| **App-Managed Dir** | `vcpkg`, `Conan`, `pip`, `NuGet` | Click **Install & Add Manager** to bootstrap an isolated root under `%LOCALAPPDATA%\pkgman\` (Windows) or `~/.pkgman/` (Linux) with preflight checks and isolated environment variables (`VIRTUAL_ENV`, `PIP_CACHE_DIR`, `VCPKG_ROOT`, `CONAN_HOME`, `NUGET_PACKAGES`, `DOTNET_CLI_HOME`, generated `NuGet.Config`). |
| **Host System Only** | `winget`, `apt`, `yum` / `dnf` | Managed cleanly at the OS level using native system binaries and explicit opt-in elevation prompts; isolated directory creation is disabled by design. |

---

## 3. Supported Package Managers & Project Scoping

![PkgMan Installed Package Inventory](../assets/images/pkgman-pip.png)

- **vcpkg:** Inspects classic and manifest-mode ports, supports port feature toggles and custom triplets, detects git registry baselines, and scopes to folders containing `vcpkg.json`.
- **Conan 2.x:** Lists cached recipes and reads project requirements from both `conanfile.txt` and `conanfile.py`, lets you attach custom `-o key=value` recipe options and profiles, and supports isolated venv-backed Conan installs.
- **pip (Python):** Searches PyPI with cached metadata, manages packages in existing system/project interpreters or isolated app-managed virtualenvs, and supports project scoping targeting `.venv`/`venv`/`env`.
- **NuGet (.NET):** Inspects package references across `.csproj`, `.sln`, and `.slnx` scopes or manages an isolated local package/tool environment without polluting global user caches.
- **winget (Windows) / apt & yum/dnf (Linux):** Search, install, upgrade, and remove native host applications and system libraries with status tracking inside the Environment Health Ring.

---

## 4. Multi-Variant C++ Workflows & Explicit Elevation Consent

![PkgMan Registry Search & Variant Staging](../assets/images/pkgman-search.png)

- **Variant Config Drawer & Compiler Build Logs:** C++ ports and recipes distinguish sibling variants by target triplet/profile, features, and Conan options (showing `Variant N of M` indicators). Open **Configure Variant** to switch triplets, append features or `shared=True` / `fPIC=True` options, preview the exact CLI invocation, and review expandable build output logs per package.
- **Strict Elevation Guardrails:** PkgMan **never** silently escalates privileges. When an operation on `winget`, `apt`, `yum`, or a system Python interpreter requires admin permissions, PkgMan prompts you in the UI banner before invoking OS authorization (Windows UAC `runas` or Linux `pkexec`/`sudo`).
- **Periodic Update Checks:** A background scheduler refreshes package update availability on configured intervals and summarizes actionable upgrades across all managers in the sidebar Health Ring.

---

## 5. Selective Dependency Exports & CMake Toolchain Bundles

![PkgMan Selective Export & Live Manifest Preview](../assets/images/pkgman-export.png)

Rather than exporting every tool or utility in an environment blindly, PkgMan lets you check specific installed packages or stage search/variant candidates (**+ Export** in search cards or **Stage for Export** inside the Variant Drawer), filter by target triplet/toolchain, toggle version pinning or features/options, and preview generated files live before writing to your project directory:

| Provider | Supported Project & Toolchain Export Formats |
| :--- | :--- |
| **vcpkg** | `vcpkg.json`, `vcpkg-configuration.json` (git builtin baseline), `CMakePresets.json`, `vcpkg-toolchain.cmake`, and the 4-file **CMake Toolchain Bundle** (all four files written atomically to one directory). |
| **Conan** | `conanfile.txt`, `conanfile.py`, `conan-profile.ini`, `CMakePresets.json`, `conan-toolchain.cmake`, and the 4-file **CMake Toolchain Bundle**. |
| **pip** | `requirements.txt` (filtered cleanly to selected dependencies, with optional version pinning). |
| **NuGet** | `PackageReferences.props`, `Directory.Packages.props` (Central Package Management), `packages.config`, and `dotnet-tools.json`. |
| **winget / apt / yum** | `packages.json` (`winget import` manifest), `packages.txt`, and executable `install-packages.sh` bootstrap scripts. |

> **Safe Export Sanitation:** PkgMan never leaks UI settings (such as workspace names or theme preferences) into exported manifest files and validates output paths and filenames against path traversal before writing.

---

## 6. Modern Dark/Light Theme, Shortcuts & CLI Flags

- **Modern Dark-First Theme:** Launches in the modern dark workspace (with matching dark Windows title bar) and supports one-click toggling to light mode; all semantic palettes meet WCAG AA contrast targets.
- **Command-Line Flags:**
  - `--use-fakes` — Opens PkgMan with deterministic demo/in-memory managers so you can explore CMake toolchain exports, Search, Variant Drawers, and 3-mode onboarding without altering host packages.

---

## Links & Support

- [Product Page](https://www.honeadevwrx.com/products/pkgman)
- [Software Development Tools](https://www.honeadevwrx.com/products/dev-tools)
- [Downloads (Free)](https://www.honeadevwrx.com/downloads#pkgman)
- [Support & CLI Reference](support.html)
- [Privacy Policy](privacy-policy.html)
- [Terms of Use](terms.html)
