# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

**Live app:** https://marielagarciagonzalez88-sys.github.io/FHIR809/

> **Educational prototype only.** Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## Current app features

### Patient dashboard
- Welcome screen with a quick overview of available laboratory tests.
- Summary counts for tests, tests with history, and results flagged by the source laboratory.
- Shortcuts to results, trends, and the health summary.
- Refresh action to check for new or updated laboratory observations.

### Laboratory results
- Shows the latest result for each test and unit.
- Groups tests into Complete Blood Count (CBC), Comprehensive Metabolic Panel (CMP), Lipid Profile, and Other Tests.
- Displays the result value, unit, date, reference range, interpretation, and result status when those details are available.
- Includes search by test name or LOINC code.
- Provides filters for test group, date, interpretation, and favorites.
- Shows a detailed view with the full measurement history and a comparison table.
- Displays a history graph when at least two dated numeric results with comparable units are available.
- Includes print / Save PDF support.

### Reference ranges and interpretation
- A reference range supplied with the individual FHIR Observation is preferred.
- The app does **not** invent a missing reference range or assume that one generic range applies to every patient.
- When the laboratory supplies an interpretation flag, such as normal, high, low, or abnormal, the app displays that flag.
- If no laboratory interpretation is supplied, the app compares a numeric result only with that Observation's own reference range, and only when the units are compatible.
- If the result or a suitable reference range is missing, or the units do not match, the app displays **Interpretation unavailable**.
- A result marked high or low is not a diagnosis. Clinical meaning depends on the patient's history and the laboratory's methods and reference interval.

### Patient health summary
- Shows recorded conditions, allergies, medication requests, and immunizations.
- Provides a plain-language overview of the information available in the connected patient record.
- Highlights laboratory results flagged by the reporting system and suggests discussing them with a healthcare professional.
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
| Observation | Laboratory results and measurement history |
| Condition | Recorded health conditions |
| AllergyIntolerance | Recorded allergies |
| MedicationRequest | Medication requests |
| Immunization | Immunization records |

Laboratory observations are requested using the laboratory category and sorted by date. The app reads FHIR Bundle entries and follows available pagination links, with a bounded number of pages.

The launch page requests patient-context read access for the resources above, along with the standard SMART launch identity scopes. The app does not create or modify clinical records.

## Reference range limitations

Reference intervals vary by laboratory, method, units, age, sex, and other clinical factors. LabZenvora therefore prioritizes the reference range included in each laboratory Observation. If a suitable range is not present, the app avoids guessing and may show **Not provided** or **Interpretation unavailable**.

The current app does not claim to provide a comprehensive set of U.S. standard reference ranges for every test. Some clinical measures (for example, cholesterol, HbA1c, and eGFR) may require clinical decision thresholds or additional context rather than a single general reference interval.

## Run and host the project

This is a static HTML, CSS, and JavaScript project. There is no package installation or build step.

- `index.html`: patient dashboard, FHIR data display, laboratory result details, history charts, interpretation, bilingual interface, and optional sharing.
- `launch.html`: SMART authorization and sandbox launch configuration.
- `health.html`: static hosting check.
- `DEMO.md`: demonstration walkthrough.

To host a fork, enable GitHub Pages for the repository's deployment branch and update the SMART redirect URL and hosting configuration for that fork.

## Optional SMART Health Link sharing

The optional sharing feature encrypts a patient summary in the browser and uploads the encrypted content to the public SHL demo service. Anyone who obtains the required link and key may be able to read the summary. The static prototype cannot guarantee revocation or expiry. Use synthetic data only. Interoperability and clinical suitability of the generated summary have not been independently validated.

## Project purpose

LabZenvora demonstrates how SMART on FHIR can make patient-authorized health information easier to explore. Its current focus is a clear patient dashboard, laboratory result history, cautious display of laboratory-provided interpretation and reference range information, and transparent handling of missing data.
