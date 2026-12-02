# Privacy Policy for LedgerStudio

**Effective Date:** November 27, 2026  
**Organization:** HoneaDevWrx  
**Supported Platforms:** Android and Windows 10/11  
**Contact:** `honeadevwrx@outlook.com`

LedgerStudio ("the Application") is developed by **HoneaDevWrx** as an on-device business management and financial recordkeeping application for Android and Windows 10/11, enabling small businesses to manage client and financial records without cloud subscription services.

## 1. Zero Data Collection & Local SQLite Storage

LedgerStudio **does not collect, transmit, rent, or sell personal, commercial, financial, or usage data**.
- Business profiles, client contact records, quotations, invoices, payment logs, client digital signatures, billable time entries, deductible expenses, and mileage records reside exclusively within an application-private local SQLite database on the user's device.
- LedgerStudio incorporates **no backend cloud servers**, **no third-party analytics SDKs**, **no crash telemetry**, and **no advertising trackers**.

## 2. Encrypted Vault Backups (`.lsvault`)

When exporting an `.lsvault` archive, the Application compresses and encrypts the local ledger on-device using a user-supplied passphrase (**PBKDF2-SHA256 at 100,000 iterations + AES-256-GCM**) prior to invoking the operating system file picker or share sheet. HoneaDevWrx never receives passphrases or backup archives.

## 3. Permissions & Storefront Licensing

- **Local File Access & Share Sheet:** Accessed exclusively when the user initiates PDF export, CSV export, or `.lsvault` backup and restore operations.
- **Storefront Upgrades:** Optional Pro Edition licensing is processed directly by the respective platform storefront provider (Google LLC or Microsoft Corporation) without external HoneaDevWrx servers, and cached locally via an integrity-verified entitlement marker for offline operation.

## 4. Data Erasure

All business records may be deleted immediately via **Vault & Tax -> Erase All Local Data**, or by uninstalling the Application from the device.

## 5. Children's Privacy & Contact

Intended for commercial operators and adults (18+). Inquiries regarding this policy may be directed to `honeadevwrx@outlook.com`.
