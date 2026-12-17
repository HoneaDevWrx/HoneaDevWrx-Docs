# PkgMan — User Guide & Technical Reference

**Software Development Tools &bull; PkgMan &bull; 100% Free**

Technical documentation for **PkgMan (Universal Package Manager)** on Windows 10/11 and Linux: managing `vcpkg`, `Conan`, `pip`, `NuGet`, `winget`, `apt`, and `yum`/`dnf` from one dark-first workspace with isolated app-managed directories and CMake toolchain exports.

---

## 1. Installation, Verification & Local Storage

Download the latest release from [www.honeadevwrx.com/downloads#pkgman](https://www.honeadevwrx.com/downloads#pkgman):

* **Windows 10/11 (x64):** Install via **Microsoft Store** (signed MSIX), run the modern **PackWrx** per-user `PkgMan-Setup-<version>-win-x64.exe` installer, or extract `PkgMan-<version>-win-x64-portable.zip` and run `PackageManager.App.exe`.
* **Linux (x64, GTK4):** Run the **PackWrx** Linux installer (`chmod +x pkgman-installer-<ver>-linux-x64.run && ./pkgman-installer-<ver>-linux-x64.run`) or extract `PkgMan-<ver>-linux-x64.tar.gz` and launch `./pkgman`.
* **Automatic Updates:** Direct Windows & Linux PackWrx installs check `https://www.honeadevwrx.com/api/downloads?product=pkgman` and verify SHA-256 digests automatically and via **Check Updates**; Microsoft Store MSIX installs defer updates to Microsoft Store.
* **Local SQLite Database:** Stored at `%LOCALAPPDATA%\HoneaDevWrx\PkgMan\pkgman.db` (Windows) or `~/.local/share/HoneaDevWrx/PkgMan/pkgman.db` (Linux), with non-destructive migration from legacy `vpkg.db` / `packagemanager.db` directories.

---

## 2. Three-Mode Onboarding vs. Host System Only

| Mode | Managers | Behavior |
| :--- | :--- | :--- |
| **Existing Global** | `vcpkg`, `Conan`, `pip`, `NuGet` | Auto-detects installations via `VCPKG_ROOT`, Visual Studio / `vswhere`, `CONAN_HOME`, `VIRTUAL_ENV`, `py -0p`, `DOTNET_ROOT`, and `PATH`. |
| **Custom Path** | `vcpkg`, `Conan`, `pip`, `NuGet` | Points to a user-selected directory or executable with C++ whitespace path warnings. |
| **App-Managed Dir** | `vcpkg`, `Conan`, `pip`, `NuGet` | Click **Install & Add Manager** to provision an isolated environment under `%LOCALAPPDATA%\pkgman\` or `~/.pkgman/`. |
| **Host System Only** | `winget`, `apt`, `yum` / `dnf` | Runs against the OS package manager with explicit user elevation prompts. |

---

## 3. Selective Exports & CMake Toolchain Bundles

Check installed packages or stage search results (`+ Export` / `Stage for Export`), preview live output, and export filtered configurations:

| Provider | Export Formats |
| :--- | :--- |
| **vcpkg** | `vcpkg.json`, `vcpkg-configuration.json` (git baseline), `CMakePresets.json`, `vcpkg-toolchain.cmake`, **CMake Toolchain Bundle** (4 files) |
| **Conan** | `conanfile.txt`, `conanfile.py`, `conan-profile.ini`, `CMakePresets.json`, `conan-toolchain.cmake`, **CMake Toolchain Bundle** (4 files) |
| **pip** | `requirements.txt` |
| **NuGet** | `PackageReferences.props`, `Directory.Packages.props`, `packages.config`, `dotnet-tools.json` |
| **winget / apt / yum** | `packages.json`, `packages.txt`, `install-packages.sh` |

---

* [Product Page](https://www.honeadevwrx.com/products/pkgman)
* [Downloads](https://www.honeadevwrx.com/downloads#pkgman)
* [Support & CLI Reference](support.html)
* [Privacy Policy](privacy-policy.html)
* [Terms of Use](terms.html)
