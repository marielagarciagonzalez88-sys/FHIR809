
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

### First URL to open

**Reviewer launch URL:**  
https://marielagarciagonzalez88-sys.github.io/FHIR809/launch.html

This opens the SMART authorization page directly. The welcome page is also available at https://marielagarciagonzalez88-sys.github.io/FHIR809/ and its **Sign in** button opens the same launch page.

### Sandbox and launch mode

- **Sandbox/launcher:** SMART Health IT R4 sandbox at `launch.smarthealthit.org`.
- **Launch mode:** Patient standalone launch (the app creates its own patient launch; it does not require an EHR launch).
- **Patient data:** Choose a synthetic sandbox patient. Available patients and their records can vary.
- **Manual reviewer configuration:** None is required for the normal walkthrough. The public client ID, scopes, redirect URI, and sandbox issuer are already configured in `launch.html`.

### Public SMART configuration in the app

| Setting | Value |
| :--- | :--- |
| Launch mode | Patient standalone (sandbox launch option mode `3`) |
| FHIR server (`iss`) | SMART Health IT R4 simulation server; the app builds the sandbox URL |
| Client ID | `my_web_app` |
| Scopes | `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read` |
| Redirect URI | `index.html`, relative to the deployed app origin |
| SMART library | `fhirclient@3.0.1` |

Reviewers should not enter a client secret. This is a public client, and the app uses the SMART authorization flow provided by the SDK.

### Steps to launch and test

1. Open the **Reviewer launch URL** above.
2. Wait for the SMART Health IT sandbox authorization page to load.
3. Select a synthetic patient in the sandbox and continue through the sandbox's login/authorization prompts.
4. Approve the requested access if prompted.
5. The sandbox should redirect back to LabZenvora at `index.html`.
6. Confirm that the patient dashboard loads and displays the selected patient's name and any records returned by the sandbox. The available results depend on the synthetic patient selected.
7. Open **My results** and review the available laboratory observations. Search for a test only if it appears in the selected patient's returned results; the available tests are not guaranteed to be the same for every patient.
8. Open **Trends**. A chart appears when there are enough dated numeric results with comparable units.
9. Open **Health summary** and review the available conditions, allergies, medication requests, and immunizations. A section may be empty or unavailable depending on the sandbox data and request outcome.
10. Use the language control to switch between English and Spanish. The selected language is remembered in the browser.
11. To demonstrate the optional **Kill the Clipboard** workflow, open **Profile**, choose **Create health link**, confirm the action, and display the generated SMART Health Link/QR code. Use synthetic data only.

### What a successful launch looks like

A successful launch returns to LabZenvora's patient dashboard after SMART authorization. The selected patient's name and any FHIR records successfully returned by the sandbox are displayed. The dashboard should not require a hard-coded patient name or fabricated test results. If a patient has no records for a section, or a request fails, the app should show its empty/error state rather than inventing information.

If authorization does not complete, restart from the Reviewer launch URL and select a synthetic patient again. Do not paste passwords, access tokens, or other private credentials into the README or a recording.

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
- **Launch type:** Patient standalone (`launchOptions` encodes mode `3` for the SMART sandbox). The app uses the sandbox issuer configured in `launch.html`; it does not currently read an `iss` override from the query string.
- **FHIR server base URL (`iss`):** Encoded `https://launch.smarthealthit.org/v/r4/sim/.../fhir` sandbox URL; SMART endpoints are discovered via `fhirclient`.
- **Client ID:** `my_web_app` (public client identifier; unlike a client secret or access token, it is not confidential).
- **Scopes:** `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read`. Granted scopes depend on the authorization server and user consent.
- **Redirect URI:** `index.html` (resolved relative to the deployed origin).
- **Authorize & Ready:** `launch.html` starts the OAuth2 redirect with `FHIR.oauth2.authorize()`, and `index.html` completes the code/token exchange and prepares the FHIR client with `FHIR.oauth2.ready()`.

A private-window launch test with synthetic laboratory results passed prior to drafting this README.

## Requirement 4: Accurate and understandable laboratory information

Laboratory results must be interpreted in context. A reference interval is not universal: it may vary by laboratory, testing method, equipment, units, specimen, and patient characteristics. LabZenvora makes these limitations visible instead of presenting every comparison as a definitive clinical interpretation.

- **Laboratory-specific information comes first:** When a FHIR Observation includes a laboratory-reported reference range or interpretation flag, the app displays that information as coming from the laboratory. It distinguishes these lab-reported flags from comparisons or educational guidance generated by the app.
- **Fallback ranges are examples, not the patient's laboratory interval:** If the laboratory does not provide a reference range, LabZenvora may show a clearly identified educational or published example for certain tests when the code, units, and available patient context are compatible. These examples—including LOINC-keyed guidance and University of Iowa or UW Medicine examples—may not match the laboratory's assay, method, or patient population. They must not be treated as a substitute for the performing laboratory's interval.
- **Method-dependent tests need extra caution:** Some tests, including high-sensitivity troponin assays, can have method- or assay-specific decision limits. A general guide or range cannot establish the correct threshold for a particular laboratory or diagnose a condition.
- **Missing or uncertain information stays visible:** If a range, unit, interpretation, or relevant context is not available or cannot be matched confidently, the app communicates that limitation rather than inventing a value or presenting an unsupported interpretation. Empty lists for allergies, conditions, or observations are not treated as proof that none exist.
- **Incomplete records and technical failures:** FHIR requests can return incomplete pages, no matching records, or errors. The app provides missing-data or error messaging and a warning when sections or pages could not be fully retrieved. The displayed information may therefore be incomplete.
- **Not a diagnosis:** A result outside a reference interval does not automatically mean a person has a disease, and a result inside the interval does not guarantee that everything is healthy. LabZenvora is an educational tool to support understanding and help patients prepare questions for their healthcare professionals; it does not replace laboratory review or clinical judgment.
## Requirement 5: Responsible development
- **Synthetic data:** The demonstration uses synthetic SMART Health IT R4 sandbox records. Do not use real patient information.
- **Secret protection & privacy:** No client secrets, passwords, or bearer tokens are stored in the repository (`fhirclient` keeps OAuth state/tokens in browser session storage). The sharing feature uses a public demo service and is intended only for synthetic summaries.
- **Limitations:** LabZenvora is an educational, read-only prototype. It does not diagnose conditions or recommend treatment. Some interpretations and sharing workflows have not been independently clinically validated.

## Requirement 6: "Kill the Clipboard" feature
- **Information shared:** Brings together the available patient information, conditions, allergies, medication requests, immunizations, and laboratory observations in an International Patient Summary (IPS) FHIR document bundle.
- **How it works:** After the patient confirms the action, the app creates the IPS bundle, encrypts it in the browser using the JOSE library with direct encryption and AES-256-GCM (`A256GCM`), uploads the encrypted file to the public SMART Health Link demonstration service, and displays a SMART Health Link with a QR code.
- **Recipient experience:** The generated link opens the SMART Health Link viewer. The recipient can use the link or scan the QR code to view the shared summary. The current demonstration relies on the external demo service and viewer.
- **Reducing repeated data entry:** A patient can share information already present in the connected record, allowing a recipient to review that summary during intake rather than asking the patient to manually re-enter every available item.
- **Current Status — implemented and tested:** The end-to-end sharing workflow was tested successfully. The app builds the IPS bundle from the authorized patient's available records, asks for confirmation before uploading, encrypts the bundle in the browser, uploads it to the demo endpoint, and generates the SMART Health Link and QR code. The generated link and QR code were also tested to confirm that the recipient can open and view the shared summary. This workflow is intended for synthetic demonstration data only.
- **Remaining limitations / future work:** The current prototype relies on the external SMART Health Link demo service and viewer. It does not provide its own patient-facing preview of every section before sharing, link-revocation controls, or recipient-access management interface. These capabilities are not claimed as implemented. Before any use beyond synthetic demonstration data, the service, hosting environment, and privacy/security requirements would need further evaluation.

The successful test confirms the demonstrated sharing workflow—from creating and encrypting the IPS bundle through opening the generated link—not the availability of link-revocation or recipient-access management features.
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
