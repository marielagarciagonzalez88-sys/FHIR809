# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

**Live app:** https://marielagarciagonzalez88-sys.github.io/FHIR809/

> **Educational prototype only.** Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## What I changed from the starter app

### Lab history and trends
- **What I changed** — I grouped observations by test and unit, added a full measurement history, a comparison table, and a graph for tests with at least two dated numeric results.
- **Why** — A single result gives patients little context about changes over time.
- **Effect** — Patients can compare past and latest measurements and see trends when comparable data is available.

### Reference ranges and interpretation
- **What I changed** — I prioritized laboratory-provided ranges and flags, added limited adult fallback intervals with source labels, and separated lab-reported flags from app-calculated comparisons.
- **Why** — Reference ranges depend on the test, units, and patient context. Patients need to know where an interpretation came from.
- **Effect** — The app shows the source of a comparison and reports interpretation as unavailable when it lacks a suitable range or compatible units. A flag remains educational context and does not provide a diagnosis.

### Spanish version
- **What I changed** — I added an English/Spanish language toggle and saved the selected language in the browser.
- **Why** — Patients should be able to explore the interface in the language they prefer.
- **Effect** — Patients can switch the interface, labels, and explanatory text to Spanish and keep their preference on subsequent visits.

### Redesigned dashboard
- **What I changed** — I added a welcome overview, summary counts, shortcuts, grouped lab results, filters, and a patient health summary.
- **Why** — The starter experience needed a clearer path from the overview to individual tests and other recorded health information.
- **Effect** — Patients can scan recent results, find a test, and open its history or health summary with fewer navigation steps.

## Current app features

### Patient dashboard
- Welcome screen with a quick overview of available laboratory tests.
- Summary counts for tests, tests with history, and results flagged by the app's interpretation logic.
- Shortcuts to results, trends, and the health summary.
- Refresh action to check for new or updated laboratory observations.

### Laboratory results
- Shows the latest result for each test and unit.
- Groups tests into Complete Blood Count (CBC), Comprehensive Metabolic Panel (CMP), Lipid Profile, and Other Tests.
- Displays the result value, unit, date, reference range, interpretation, and result status when those details are available.
- Includes search by test name or LOINC code.
- Provides filters for test group, date, interpretation, and favorites.
- Shows a detailed view with the full measurement history and a comparison table.
- Displays a history graph when at least two dated numeric results are available for the test.
- Includes print / Save PDF support.

### Reference ranges and interpretation
- A reference range supplied with the individual FHIR Observation is preferred.
- If the Observation does not include a range, the app has a limited set of adult fallback intervals for selected LOINC-coded CBC and chemistry tests, plus MCH. These fallbacks are applied only when the patient was an adult on the test date and the result unit matches an accepted unit.
- The fallback list is limited and is not a comprehensive reference-range database. It should not be treated as universal for every laboratory or patient.
- When the laboratory supplies a recognized interpretation flag, such as normal (N), high (H), low (L), or abnormal (A), the app uses that flag first.
- If no recognized flag is supplied, the app compares a numeric result with an available compatible reference range.
- If the result or a suitable range is missing, or the units do not match, the app displays **Interpretation unavailable** rather than guessing.
- Lipid, diabetes, thyroid, eGFR, and other tests may require clinical decision thresholds or additional patient context. The app does not currently infer those thresholds.
- A high or low flag is not a diagnosis. Clinical meaning depends on the patient's history and the laboratory's methods and reference interval.

### Patient health summary
- Shows recorded conditions, allergies, medication requests, and immunizations.
- Provides a plain-language overview of the information available in the connected patient record.
- Highlights laboratory results flagged by the app and suggests discussing them with a healthcare professional.
- Clearly distinguishes a successful search with no records from a failed request.
- Does not treat an empty allergy list as proof that the patient has no allergies.

### Language and sharing
- English and Spanish interface.
- Language choice is saved in the browser.
- Optional SMART Health Link feature creates an encrypted summary and uploads it to the public SHL demo server.
- A QR code and shareable link are provided after creation.

## Try the app

1. Open the [LabZenvora live app](https://marielagarciagonzalez88-sys.github.io/FHIR809/).
2. Select **Sign in**.
3. Sign in using a synthetic patient in the SMART Health IT R4 sandbox.
4. Review the dashboard, open **My results**, and select a test to see its details and history.
5. Use the language button to switch between English and Spanish.

The app is designed for synthetic demonstration data. Do not use real patient information in this public prototype.

## SMART on FHIR and data access

The app uses SMART on FHIR R4 patient-standalone launch. After authorization, it restores the SMART client, reads the signed-in patient, and searches for resources in that patient's context.

| FHIR resource | Purpose in the app |
| --- | --- |
| Patient | Patient identity and birth date |
| Observation | Laboratory results, units, dates, reference ranges, interpretation flags, and history |
| Condition | Recorded health conditions |
| AllergyIntolerance | Recorded allergies |
| MedicationRequest | Medication requests |
| Immunization | Immunization records |

Laboratory observations are requested using the laboratory category and sorted by date. The app reads FHIR Bundle entries and follows available pagination links, with a bounded number of pages. The app reads patient data; it does not create or modify clinical records.

## Missing information and errors

- A successful empty search displays **No information recorded**.
- A failed request displays a message that the information could not be loaded.
- Missing laboratory reference ranges and unsupported interpretations are identified as unavailable rather than being guessed.
- If some FHIR requests fail or return incomplete pages, the dashboard warns that parts of the record may be incomplete.

## Run and host the project

This is a static HTML, CSS, and JavaScript project. There is no package installation or build step.

- `index.html`: patient dashboard, FHIR data display, laboratory result details, history charts, reference-range and interpretation logic, bilingual interface, and optional sharing.
- `launch.html`: SMART authorization and sandbox launch configuration.
- `health.html`: static hosting check.
- `DEMO.md`: demonstration walkthrough.

To host a fork, enable GitHub Pages for the repository's deployment branch and update the SMART redirect URL and hosting configuration for that fork.

## Optional SMART Health Link sharing

The optional sharing feature encrypts a patient summary in the browser and uploads the encrypted content to the public SHL demo service. Anyone who obtains the required link and key may be able to read the summary. The static prototype cannot guarantee revocation or expiry. Use synthetic data only. Interoperability and clinical suitability of the generated summary have not been independently validated.

## Project purpose

LabZenvora demonstrates how SMART on FHIR can make patient-authorized health information easier to explore. Its current focus is a clear patient dashboard, laboratory result history, cautious display of laboratory-provided and limited fallback reference ranges, patient-friendly explanations, and transparent handling of missing data.
