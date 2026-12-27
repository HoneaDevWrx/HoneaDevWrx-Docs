# LedgerStudio — Product Overview & Complete User Guide

**LedgerStudio** is developed by **HoneaDevWrx** to help small shops, workshops, trades, and independent businesses manage client relationships, quotations, invoices, job time, deductible expenses, business mileage, and tax-ready financial records across **Android** and **Windows 10/11** without the recurring monthly subscription expense of cloud platforms.

> **5-Minute Quick Start:** Install from Microsoft Store (Coming Soon) or Google Play (Coming Soon) → try the sample workspace (excluded from your 5 free docs) → set your business profile in **Vault & Tax** → create your first quote or invoice → export PDF (or back up via encrypted `.lsvault` with **LedgerStudio Pro — $24.99 one-time**). See [Plain-Language Glossary](../glossary.html) and [changelog.html](changelog.html).

---

## Contents

1. [Navigation Shell, Sample Workspace & Business Profile Setup](#1-navigation-shell-sample-workspace--business-profile-setup)
2. [Executive Dashboard, KPIs & Visual Cashflow Analytics](#2-executive-dashboard-kpis--visual-cashflow-analytics)
3. [Client CRM & Reusable Services/Rate Catalog](#3-client-crm--reusable-servicesrate-catalog)
4. [Authoring & Managing Quotes and Invoices](#4-authoring--managing-quotes-and-invoices)
5. [Document Lifecycle, Payments, Client Signatures & Vector PDFs](#5-document-lifecycle-payments-client-signatures--vector-pdfs)
6. [Field Operations: Live Job Stopwatch, Expenses & Mileage](#6-field-operations-live-job-stopwatch-expenses--mileage)
7. [Profit & Loss Reporting, Tax Reserve & Accountant CSV Pack](#7-profit--loss-reporting-tax-reserve--accountant-csv-pack)
8. [Encrypted Vault Backups & Cross-Device Migration (`.lsvault`)](#8-encrypted-vault-backups--cross-device-migration-lsvault)
9. [Getting Started, Pricing & Licensing (Starter vs. Pro)](#9-getting-started-pricing--licensing-starter-vs-pro)

---

## 1. Navigation Shell, Sample Workspace & Business Profile Setup

LedgerStudio adapts automatically to system Light and Dark appearance modes and organizes operations across five primary tabs: **Dashboard**, **Invoices**, **Field Ops**, **Clients**, and **Vault & Tax**.

- **First-Run Demonstration Workspace:** Initial launch seeds sample records (*Northstar Craft & Field LLC*, 3 clients, 4 catalog items, 5 quotes/invoices, 4 expenses, 3 mileage trips, and 2 unbilled time logs) so you can explore charts and PDF output immediately. Sample records do **not** count toward the 5-document Starter Edition allowance.
- **Workspace Data & Offline Privacy (`Vault & Tax`):** Manage local data using four controls: **Offline Privacy Guarantee** (on-device verification dialog), **Online Privacy Policy**, **Reset Sample Demo Data** (re-populates the evaluation dataset), and **Erase All Local Data** (permanently clears all sample/local tables before production entry without re-seeding on subsequent launches).
- **Business Profile & PDF Branding (`Vault & Tax`):** Configure `Business Name`, `Owner / Contact Name`, `Tagline / License #`, `Business Email`, `Phone`, `Business Address`, `Tax ID / EIN`, `Currency ($)`, `Distance Unit (mi/km)`, `Tax %`, `Hourly $`, `Mileage $`, `Reserve %`, `Invoice Prefix` (default `INV`), `Quote Prefix` (default `EST`), `PDF Hex (#0F766E)` (six-digit hex PDF accent color), `Default Payment Terms`, and `Default Invoice / Quote Notes`, then select **Save Business Profile**.

---

## 2. Executive Dashboard, KPIs & Visual Cashflow Analytics

![LedgerStudio Dashboard](../assets/images/ledgerstudio-dashboard.png)

- **Executive Header Banner:** Displays your configured `Business Name`, active tier badge (`STARTER TIER` or `PRO LICENSE`), Starter document allowance progress, and **`+ New Invoice`** / **`+ New Quote`** quick actions.
- **KPI Grid:** Monitors **COLLECTED MTD** (current-month cash receipts), **NET PROFIT YTD** (with **Est. tax reserve**), **OPEN RECEIVABLES** (with overdue alert count), and **UNBILLED TIME** (unbilled logged hours and dollar total).
- **Visual Charts:** Includes the **6-Month Cashflow & Net Profit** chart (Revenue bars, Costs bars, and Profit trendline) and **Receivables Health** ring chart (Paid, Open, and Overdue shares), followed by **Recent Quotes & Invoices** and the **Quote Pipeline** total.

---

## 3. Client CRM & Reusable Services/Rate Catalog

![LedgerStudio Clients & Catalog](../assets/images/ledgerstudio-clients.png)

- **Clients CRM:** Add or edit clients (`Contact Name *`, `Company Name`, `Email`, `Phone`, `Billing Address`, `Client Notes`). Saved documents snapshot client contact fields at save time so historical invoices remain unchanged if CRM details change later.
- **Services & Catalog:** Store reusable line items (`Service / Item Name *`, `Category`: `Service`, `Material`, or `FlatRate`, `Scope Description`, `Unit`, `Unit Price`, and `Subject to sales tax`) for one-click insertion in the Document Editor.

---

## 4. Authoring & Managing Quotes and Invoices

![LedgerStudio Quotes & Invoices](../assets/images/ledgerstudio-invoices.png)

- **Search & Filter:** Search by document number, client, company, or project scope, and filter using **All**, **Invoices**, **Quotes**, **Overdue**, and **Paid** chips.
- **Sequential Numbering:** New documents receive sequential numbers from your configured prefixes (`INV-1001`, `EST-1001`, etc.) upon save.
- **Document Editor Setup:**
  1. **Client & Document Setup:** Choose `Quote` or `Invoice`, select a saved client or type contact fields, enter `Project / Scope Title`, and adjust `Issue Date` and `Due / Valid Until` (default +14 days for Invoices, +30 days for Quotes).
  2. **Billable Line Items:** Import client hours via **`+ Unbilled Hrs`**, insert catalog items via **`Quick-add from Saved Service Catalog...` -> `Add Item`**, or add custom rows via **`+ Blank Line`** with per-line `Taxable item` toggles.
  3. **Tax, Discounts & Terms:** Apply `Tax %`, `Discount %`, and/or `Discount Flat` (discounts pro-rate proportionally across taxable and non-taxable items prior to sales tax), verify `Payment Terms` and `Notes / Warranty Details`, set `Mark ready / sent`, and select **Save Quote / Invoice**.

---

## 5. Document Lifecycle, Payments, Client Signatures & Vector PDFs

- **Actions on Document Detail:** **Export / Share PDF**, **Edit Document**, **Convert Quote -> Invoice** (for quotes), and **Delete**.
- **Quote-to-Invoice Conversion:** Converts an approved quote to `Accepted`, clones all line items, discounts, terms, and any captured signature onto a new Invoice, and consumes **zero additional Starter Edition slots**.
- **Record Payment:** Log partial deposits or full payments (`Card`, `BankTransfer`, `Cash`, `Check`, `Other`) with an optional reference number. Paid and remaining balances recalculate automatically, partially paid invoices transition from `PARTIALLYPAID` to `OVERDUE` if the due date passes with an unpaid balance remaining, and up to the three most recent recorded payments print under `PAYMENT HISTORY` on exported Invoice PDFs.
- **On-Device Digital Signatures (Pro Edition):** Capture client signatures directly via touch, stylus, or mouse, bind `Client Full Name`, and select **Save Signature to PDF** to embed vector strokes onto exported Letter-size PDFs (and automatically mark `Draft`/`Sent` quotes `Accepted`).
- **PDF Footer Branding:** Starter Edition PDFs include a standard LedgerStudio footer; LedgerStudio Pro generates white-label PDFs displaying your configured `Business Name` and document number.

| Status Condition | In-App Badge | Exported PDF Badge |
| --- | --- | --- |
| Saved as Draft | `DRAFT` | `DRAFT` |
| Issued / Ready | `SENT` | `SENT` (Quote) / `DUE` (Invoice) |
| Signed or Converted Quote | `ACCEPTED` | `APPROVED` |
| Partial Payment (Current) | `PARTIALLYPAID` | `PARTIAL` |
| Past Due Date with Balance | `OVERDUE` | `OVERDUE` |
| Paid in Full | `PAID` | `PAID` |

---

## 6. Field Operations: Live Job Stopwatch, Expenses & Mileage

![LedgerStudio Field Ops](../assets/images/ledgerstudio-fieldops.png)

- **Billable Time:** Start the persistent **LIVE JOB STOPWATCH** (`Start Timer` / `Stop & Log Time`; continues tracking across tab switches and restarts with a 1.0-minute minimum) or enter sessions via **`+ Log Manual Time`**. Saving an Invoice imported via `+ Unbilled Hrs` transitions linked time entries to `BILLED`; deleting the line item or invoice automatically reverts them to `UNBILLED`.
- **Expenses:** Record vendor costs across 10 categories (`Materials`, `Supplies`, `Tools & Equipment`, `Subcontractors`, `Travel & Meals`, `Software & Licenses`, `Insurance`, `Marketing`, `Utilities & Office`, `Other`), optional client link, receipt reference, and `Reimbursable by client` flag.
- **Mileage:** Log `Trip Purpose *`, `Start Location`, `Destination`, `Distance *`, and `Rate / unit` (`mi` or `km`), computing deductible trip value (`Distance × Rate`) automatically.

---

## 7. Profit & Loss Reporting, Tax Reserve & Accountant CSV Pack

![LedgerStudio Vault & Tax](../assets/images/ledgerstudio-vault.png)

Filter financial metrics under **Vault & Tax -> Profit & Loss + Tax Readiness** across `ThisMonth`, `ThisQuarter`, `YearToDate`, or `AllTime`:

- `Gross Revenue Collected`: Cash payments received within the selected period.
- `Net Operating Profit = Gross Revenue Collected - (Direct Expenses + Mileage Deductions)`
- `Estimated Tax Reserve`: Calculated at your configured `Reserve %` (0%–60%) whenever Net Operating Profit is positive.
- `Safe-to-Spend Net Income = Net Operating Profit - Estimated Tax Reserve`

With **LedgerStudio Pro**, export a formatted **P&L Tax PDF** or four UTF-8 CSV files:

| Export Action | Columns |
| --- | --- |
| **Invoices CSV** | `DocumentNumber, Type, Status, IssueDate, DueDate, ClientName, ClientCompany, ProjectTitle, Subtotal, Discount, Tax, Total, AmountPaid, BalanceDue, SignedBy` |
| **Expenses CSV** | `Date, Category, Vendor, Description, Amount, ClientName, Reimbursable, ReceiptRef` |
| **Mileage CSV** | `Date, Purpose, StartLocation, EndLocation, Distance(mi\|km), Rate, DeductionAmount, ClientName` |
| **Time CSV** | `Date, ClientName, ProjectName, TaskNotes, DurationMinutes, HourlyRate, BillableAmount, Billed` |

---

## 8. Encrypted Vault Backups & Cross-Device Migration (`.lsvault`)

1. Open **Vault & Tax -> Encrypted Vault (.lsvault)**.
2. Enter an encryption passphrase (at least 6 characters) and select **Export Encrypted Backup** (bundles all 9 local tables and encrypts the archive locally with your passphrase).
3. Transfer the `.lsvault` file to your destination Android or Windows device via USB, network share, or file transfer.
4. Enter the identical passphrase on the destination device and select **Restore .lsvault File** to atomically restore all records and relational links.

---

## 9. Getting Started, Pricing & Licensing (Starter vs. Pro)

LedgerStudio Starter includes full operational tracking at zero cost. LedgerStudio is distributed and updated exclusively through official app storefronts — it is not offered as a direct download. Upgrading to **LedgerStudio Pro** is a single **$24.99 USD one-time** in-app purchase (no monthly or annual subscription), saved locally on your device so Pro features continue working offline.

### Install, Upgrade & Restore Purchase

- **Install on Windows 10/11:** Find LedgerStudio on the [Microsoft Store — Coming Soon (via honeadevwrx.com/products/ledgerstudio)](https://www.honeadevwrx.com/products/ledgerstudio).
- **Install on Android:** Search for **LedgerStudio** by HoneaDevWrx in **Google Play (Coming Soon)**.
- **Upgrade to Pro ($24.99 USD One-Time):** Open **Vault & Tax -> Pro Studio** inside the app and complete the one-time storefront purchase. There are no recurring subscription charges.
- **Restore Store Purchase on a New Device:** Sign in with the same Microsoft Store or Google Play account used for the original purchase, open LedgerStudio, and choose **Vault & Tax -> Pro Studio -> Restore Store Purchase**. Because storefront purchases are managed independently by each platform, Pro licenses restore within the originating storefront platform.

| Capability | Starter Edition (Free) | LedgerStudio Pro ($24.99 USD One-Time) |
| --- | --- | --- |
| **Price & Billing** | **Free** | **$24.99 USD one-time** in-app purchase (no subscription) |
| **Quotes & Invoices** | Up to 5 user-created documents (sample demo records & quote-to-invoice conversions excluded) | Unlimited quotations & invoices |
| **PDF Generation** | Letter-size vector PDF with standard LedgerStudio footer | White-label branded vector PDF |
| **Client Signatures** | Not included | On-device touch, stylus & pointer signature capture embedded in PDFs |
| **Accounting & Tax Exports** | On-screen Profit & Loss summary | P&L Tax Reserve PDF & 4-file Accountant CSV pack |
| **Encrypted Vault Backup** | Private on-device database storage | Encrypted `.lsvault` export & restore |
| **CRM, Timer, Expenses & Mileage** | Included in full | Included in full |

See [Business Applications](https://www.honeadevwrx.com/products/business) or [Business Pricing](https://www.honeadevwrx.com/pricing?category=business).

For technical assistance, contact `support@honeadevwrx.com`.
