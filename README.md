
# LabZenvora
*Your results. Your health. Your clarity.*

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

- **Live app:** https://marielagarciagonzalez88-sys.github.io/FHIR809/
- **Repository:** https://github.com/marielagarciagonzalez88-sys/FHIR809

> Educational prototype only. Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## What I changed from the starter app

### Lab history and trends

- **What I changed** — I grouped observations by test and unit and added measurement history, comparison selectors and trend charts for comparable dated results.
- **Why** — A single result gives patients little context about changes over time.
- **Effect** — Patients can compare earlier and recent measurements and see trends when enough comparable data is available.

### Reference ranges and interpretation

- **What I changed** — I added displays for laboratory-provided ranges and flags, limited reference examples and separately labeled app comparisons. I also adjusted number formatting to preserve precision near relevant limits.
- **Why** — Patients need to understand the units and source of a flag. Rounding can make a value look inconsistent with its interpretation.
- **Effect** — Patients can distinguish lab-reported information from app guidance and see when a method-specific range or additional context is needed.

### Spanish version

- **What I changed** — I added a Spanish interface alongside English, with a language switch that remembers the selected language in the browser.
- **Why** — Patients may understand their health information more easily in their preferred language.
- **Effect** — Patients can switch languages while reviewing results, trends and the health summary.

### Redesigned dashboard

- **What I changed** — I reorganized the home page into summary cards and added shortcuts to My results, Trends and Health summary.
- **Why** — Patients need a clear starting point for finding results and navigating their record.
- **Effect** — Patients can see available tests, results with history and flagged results at a glance, then open the section they want to explore.

## Launch instructions

| Item | Value |
| :--- | :--- |
| First URL to open | `https://marielagarciagonzalez88-sys.github.io/FHIR809/` (welcome page; links to `launch.html` on **Sign in**) |
| Sandbox | SMART Health IT R4 sandbox (`launch.smarthealthit.org`, synthetic patients only) |
| Launch mode | Patient standalone launch (no EHR launch context required) |
| Settings to enter | None for the standard reviewer walkthrough |

Steps:
1. Open `https://marielagarciagonzalez88-sys.github.io/FHIR809/` and confirm *A clearer view of your lab results* and **Sign in** appear.
2. Select **Sign in** to navigate to `launch.html`, which initiates SMART authorization (with optional language toggle between English and Spanish).
3. On the sandbox login screen, select a synthetic patient record and continue to the app.
4. Confirm the dashboard shows **Home**, **My results**, **Trends**, **Health summary**, and **Profile**.
5. Open **My results**, search `718-7` (or another returned test), inspect units, reference ranges, and history, and explore **Trends** where at least two dated numeric measurements with comparable units exist.
6. Open **Health summary**, toggle English/Spanish, and—if demonstrating the optional sharing prototype—open **Profile** and select **Create health link** to generate a SMART Health Link and QR code. Open the generated link on a phone and confirm that the health summary appears.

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
- **Changes from the starter app:** Moved from a basic single-patient viewer to a bilingual dashboard with grouped lab history, trend charts, CBC component expansion, layered reference-range/flag labeling, clearer missing-data states, and an optional sharing prototype.

## Requirement 2: FHIR data retrieval and use
**Sandbox:** SMART Health IT R4 sandbox (`launch.smarthealthit.org`), using synthetic patient records.

| Resource / Request | Used for |
| :--- | :--- |
| `Patient/{id}` (`client.patient.read()`) | Patient identity, name, birth date, and demographics |
| `Observation?patient={id}&category=laboratory&_sort=-date&_count=100` (fallback without `category=laboratory` if needed) | Lab results, history, trend charts, and overview counts |
| `Condition?patient={id}&_count=20` | Recorded conditions in **Health summary** and IPS bundle |
| `AllergyIntolerance?patient={id}&_count=20` | Recorded allergies in **Health summary** and IPS bundle |
| `MedicationRequest?patient={id}&_count=20` | Medication requests in **Health summary** and IPS bundle |
| `Immunization?patient={id}&_count=20` | Immunization records in **Health summary** and IPS bundle |

Clinical resources scope to the authorized patient `{id}` and refer back to `Patient` via `subject` or `patient` references. `readPages()` follows `next` links up to five pages and sets a partial-data warning if pages are truncated or fail. Records marked `entered-in-error` are filtered out of summary lists.

## Requirement 3: SMART workflow and settings
LabZenvora uses a patient-standalone launch against the SMART Health IT R4 sandbox (`fhirclient@3.0.1`):
- **Launch type:** Patient standalone (`launchOptions` encodes mode `3` for the SMART sandbox; a query-string `iss` override still allows SMART Launcher entry).
- **FHIR server base URL (`iss`):** Encoded `https://launch.smarthealthit.org/v/r4/sim/.../fhir` sandbox URL; SMART endpoints are discovered via `fhirclient`.
- **Client ID:** `my_web_app` (public client identifier; unlike a client secret or access token, it is not confidential).
- **Scopes:** `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read`. Granted scopes depend on the authorization server and user consent.
- **Redirect URI:** `index.html` (resolved relative to the deployed origin).
- **Authorize & Ready:** `launch.html` starts the OAuth2 redirect with `FHIR.oauth2.authorize()`, and `index.html` completes the code/token exchange and prepares the FHIR client with `FHIR.oauth2.ready()`.

A private-window launch test with synthetic laboratory results passed prior to drafting this README.

## Requirement 4: Accurate and understandable information
- **Results & precision:** Separates lab-reported flags from app-side comparisons; retains appropriate CBC/sodium precision in overviews and up to four significant digits in history/charts, preserving original values when rounding would cross a compatible reference limit.
- **Missing data:** Displays *No information recorded* or loading/error messages when data is absent or a request fails. Empty allergy, condition, or observation lists never become "no known allergies" or "no conditions."
- **Limitations:** Incomplete pages or failed sections trigger a warning banner; educational guides and fallback ranges (including LOINC-keyed guides, University of Iowa examples, and method-dependent markers such as high-sensitivity troponin I) do not replace laboratory-specific intervals or clinical diagnosis.

## Requirement 5: Responsible development
- **Synthetic data:** The demonstration uses synthetic SMART Health IT R4 sandbox records. Do not use real patient information.
- **Secret protection & privacy:** No client secrets, passwords, or bearer tokens are stored in the repository (`fhirclient` keeps OAuth state/tokens in browser session storage). The sharing feature uses a public demo service and is intended only for synthetic summaries.
- **Limitations:** LabZenvora is an educational, read-only prototype. It does not diagnose conditions or recommend treatment. Some interpretations and sharing workflows have not been independently clinically validated.

## Requirement 6: "Kill the Clipboard" feature
- **Information shared:** Brings together available patient information, conditions, allergies, medication requests, immunizations, and laboratory results in an IPS document bundle.
- **Patient experience:** Offers a SMART Health Link and QR code for sharing a synthetic summary after confirmation.
- **Reducing repeated data entry:** A recipient could review a digital summary during intake instead of asking the patient to enter the same information again.
- **Current status:** Client-side encryption (`jose` / `A256GCM`) and upload to the demo endpoint are implemented, but recipient rendering and clinical interoperability remain unverified. Use synthetic information only.

## Files

| File / Folder | Purpose |
| :--- | :--- |
| `prompts` | Saved prompts / notes used during development |
| `.gitattributes` | Git line-ending / attribute rules |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages |
| `README.md` | Launch instructions and credential requirement notes |
| `health.html` | Static hosting check |
| `index.html` | Dashboard, lab history and trends, health summary, and sharing prototype |
| `launch.html` | Bilingual sign-in welcome page |
