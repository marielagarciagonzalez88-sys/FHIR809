
# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

- **Live app:** https://marielagarciagonzalez88-sys.github.io/FHIR809/
- **Repository:** https://github.com/marielagarciagonzalez88-sys/FHIR809

> **Educational prototype only.** Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## Launch instructions

| Item | Value |
| --- | --- |
| First URL to open | `https://marielagarciagonzalez88-sys.github.io/FHIR809/` (welcome page; links to `launch.html` on **Sign in**) |
| Sandbox | SMART Health IT R4 sandbox (`launch.smarthealthit.org`, synthetic patients only) |
| Launch mode | Patient standalone launch (no EHR launch context required) |
| Settings to enter | None for standard review; public client ID `my_web_app` is preconfigured |

Steps:

1. Open `https://marielagarciagonzalez88-sys.github.io/FHIR809/` and confirm **A clearer view of your lab results** and **Sign in** appear.
2. Select **Sign in** to navigate to `launch.html`, which initiates SMART authorization (with optional language toggle between English and Spanish).
3. On the sandbox login screen, select a synthetic patient record and approve the requested read-only permissions.
4. Confirm redirect back to `index.html` (`https://marielagarciagonzalez88-sys.github.io/FHIR809/index.html`) showing **Home**, **My results**, **Trends**, **Health summary**, and **Profile**.
5. Open **My results**, search `718-7` (or another returned test), inspect units, reference ranges, and history, and explore **Trends** where at least two dated numeric measurements with comparable units exist.
6. Open **Health summary**, toggle English/Spanish, and—if demonstrating the prototype—open **Profile** and select **Create health link** to generate a SMART Health Link and QR code.

`health.html` confirms static hosting is being served. If sign-in fails, close the tab and restart from step 1.

## Requirement 1: Working app and clear purpose

- **Who it is for:** Patients reviewing laboratory results and linked health records in English or Spanish.
- **Problem:** Test names, units, reference ranges, flags, and single-point snapshots make longitudinal changes difficult for patients to interpret.
- **What patients can do:**
  - Browse **My results** and open a test's details, units, date, reference information, and interpretation.
  - Compare earlier measurements in the history view, use the comparison selectors, print/save PDF, and explore **Trends** when comparable dated numeric results are available.
  - Review recorded conditions, allergies, medication requests, and immunizations in **Health summary**, along with a patient-friendly overview.
  - Switch between English and Spanish with browser persistence (`localStorage`).
  - Create an International Patient Summary (IPS) document bundle and share it via an optional SMART Health Link and QR code prototype.
- **Changes from the starter app:** Moved from a basic single-patient viewer to a bilingual dashboard with grouped lab history, trend charts, CBC component expansion, layered reference-range/flag labeling, clearer missing-data states, and an optional client-side encrypted sharing prototype.

## Requirement 2: FHIR data retrieval and use

**Sandbox:** SMART Health IT R4 sandbox (`launch.smarthealthit.org`), using synthetic patient records.

| Resource / Request | Used for |
| --- | --- |
| `Patient/{id}` (`client.patient.read()`) | Patient identity, name, birth date, and demographics |
| `Observation?patient={id}&category=laboratory&_sort=-date&_count=100` (fallback without `category=laboratory` if needed) | Lab results, history, trend charts, and overview counts |
| `Condition?patient={id}&_count=20` | Recorded conditions in **Health summary** and IPS bundle |
| `AllergyIntolerance?patient={id}&_count=20` | Recorded allergies in **Health summary** and IPS bundle |
| `MedicationRequest?patient={id}&_count=20` | Medication requests in **Health summary** and IPS bundle |
| `Immunization?patient={id}&_count=20` | Immunization records in **Health summary** and IPS bundle |

**How the resources relate:** Clinical resources scope to the authorized patient `{id}` and refer back to `Patient` via `subject` or `patient` references. `readPages()` follows `next` links up to five pages and sets a partial-data warning if pages are truncated or fail. Records marked `entered-in-error` are filtered out of summary lists.

## Requirement 3: SMART workflow and settings

Library: [`fhirclient.js` 3.0.1](https://docs.smarthealthit.org/client-js/), loaded from jsDelivr.

| Component | In this app |
| --- | --- |
| Launch type | **Patient standalone** (`launchOptions` index `0` is `3` in `launch.html`). Patient context is granted during sandbox patient selection (`launch/patient`). If an `iss` query parameter is supplied, the sandbox/launcher can override the default. |
| FHIR server base URL (`iss`) | `sandboxIss`, built as `https://launch.smarthealthit.org/v/r4/sim/{base64url(JSON.stringify(launchOptions))}/fhir`. `FHIR.oauth2.authorize()` uses SMART discovery (`{iss}/.well-known/smart-configuration`) to locate authorization and token endpoints. |
| Client ID | `my_web_app`: identifies the application publicly (not a secret). This is a public client with **no client secret**; PKCE protects the authorization-code exchange, and access tokens are separate short-lived bearer credentials issued after sign-in. |
| Scopes | `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read` — read-only patient scopes required for context, demographics, health summary, and lab history. If fewer scopes are granted, requests fail with auth errors rather than escalating. |
| Redirect URI | `index.html`, resolved by `fhirclient.js` to `https://marielagarciagonzalez88-sys.github.io/FHIR809/index.html`; must match the registered redirect configuration. |
| Starting authorization | `launch.html` calls `FHIR.oauth2.authorize({ clientId, scope, redirectUri, iss })`, generating PKCE/state parameters and redirecting to the authorization server. |
| Completing authorization | `index.html` calls `FHIR.oauth2.ready()`, validates `state`, exchanges the authorization code and verifier for an access token, and returns the `client` used for FHIR requests. |

## Requirement 4: Accurate and understandable information

- **Results & precision:** Separates lab-reported flags from app-side comparisons; retains appropriate CBC/sodium precision in overviews and up to four significant digits in history/charts, preserving original values when rounding would cross a compatible reference limit.
- **Missing data:** Displays **No information recorded** or loading/error messages when data is absent or a request fails. Empty allergy, condition, or observation lists never become "no known allergies" or "no conditions."
- **Limitations:** Incomplete pages or failed sections trigger a warning banner; educational guides and fallback ranges (including LOINC-keyed guides, University of Iowa examples, and method-dependent markers such as high-sensitivity troponin I) do not replace laboratory-specific intervals or clinical diagnosis.

## Requirement 5: Responsible development

- **Synthetic data:** Connects to synthetic SMART Health IT R4 sandbox records only; must not be used with real PHI.
- **Secret protection:** No passwords, client secrets, or tokens are committed to the repository. OAuth/session state resides in browser `sessionStorage` (managed by `fhirclient.js`), is cleared on **Sign out** (`sessionStorage.clear()`), and is never exposed in the demo recording.
- **Limitations:** Read-only prototype (no create, update, or delete); fallback interpretations and sharing workflows are not independently clinically validated; the optional SMART Health Link feature uses the public demonstration service `api.vaxx.link` and `viewer.tcpdev.org` without enterprise revocation, passcodes, or expiry guarantees.

## Requirement 6: "Kill the Clipboard" feature

- **Information shared:** Builds a FHIR document `Bundle` (`Composition` with LOINC `60591-5` plus `Patient`, `Condition`, `AllergyIntolerance`, `MedicationRequest`, `Immunization`, and `Observation` entries), encrypts it client-side with `jose` (`CompactEncrypt`, `alg: "dir"`, `enc: "A256GCM"`, random 32-byte key).
- **How it works:** Uploads the encrypted payload to `https://api.vaxx.link/api/shl` using the returned `managementToken`, constructs an `shlink:/` payload (`url`, `key`, `label`), and renders a link (`https://viewer.tcpdev.org/shlink.html#...`) and QR code (`qrcodejs`).
- **Reducing repeated data entry:** Allows a patient to share one scannable summary instead of re-entering demographics, conditions, allergies, medications, and labs during intake.
- **Current status & planned improvements:** Client-side encryption, upload, link/QR generation, and synthetic-data disclosures work; recipient rendering, revocation, passcodes, expiry controls, and independent clinical/interoperability validation remain planned/unverified.

## Files

| File | Purpose |
| --- | --- |
| `launch.html` | Starts patient standalone SMART sign-in with `FHIR.oauth2.authorize()` and bilingual copy. |
| `index.html` | Redirect target (`FHIR.oauth2.ready()`), dashboard, lab history/trends, health summary, and SHL/QR prototype. |
| `health.html` | Static hosting check. |

## Diagram

```mermaid
sequenceDiagram
  autonumber
  actor U as Patient
  participant W as index.html (Welcome)
  participant L as launch.html
  participant A as SMART Sandbox Auth
  participant I as index.html (Dashboard)
  participant F as SMART Health IT R4 FHIR
  participant J as jose (CDN)
  participant V as api.vaxx.link
  participant R as viewer.tcpdev.org

  U->>W: Open GitHub Pages URL
  W->>L: Click Sign in
  L->>A: FHIR.oauth2.authorize() (patient standalone, scopes)
  A-->>U: Patient login + approve scopes
  A->>I: Redirect to index.html (?code & state)
  I->>A: FHIR.oauth2.ready() (PKCE code exchange)
  A-->>I: access_token + patient context

  I->>F: Patient/{id}, Condition, AllergyIntolerance, MedicationRequest, Immunization, Observation
  F-->>I: FHIR Bundles (paged up to 5 pages)
  I-->>U: Home, My results, Trends, Health summary

  opt Optional SMART Health Link
    U->>I: Create health link
    I->>I: Build IPS Bundle
    I->>J: CompactEncrypt (dir, A256GCM)
    J-->>I: JWE + 32-byte key
    I->>V: POST /api/shl + POST /api/shl/{id}/file
    V-->>I: 200 OK
    I-->>U: shlink viewer URL + QR code
    U->>R: Scan / open viewer link
  end
