# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

**Live app:** [Open LabZenvora](https://marielagarciagonzalez88-sys.github.io/FHIR809/)  
**Repository:** [FHIR809 on GitHub](https://github.com/marielagarciagonzalez88-sys/FHIR809)

> **Educational prototype only.** Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## Requirement 1: Working app and clear purpose

**Who it is for:** LabZenvora is a bilingual educational dashboard for patients reviewing their laboratory results.

**Problem:** Test names, units, reference ranges and flags can be difficult to understand. A single measurement also gives little context about changes over time.

**What patients can do:**

- Browse My results and open a test’s details, units, date, range and interpretation.
- Compare earlier measurements in the history view and explore Trends when comparable dated results are available.
- Review recorded conditions, allergies, medication requests and immunizations in Health summary.
- Switch between English and Spanish.

**Changes from the starter app:** I redesigned the dashboard and added lab history, trend views, reference-range comparisons and Spanish support.

## Requirement 2: FHIR data retrieval and use

**Sandbox:** SMART Health IT R4, using synthetic patient records.

**How I use the resources:**

- **Patient** supplies the selected record’s identity and demographics.
- **Observation** supplies laboratory values, units, dates and available reference information for results and history.
- **Condition** and **AllergyIntolerance** supply recorded conditions and allergies for the health summary.
- **MedicationRequest** and **Immunization** supply medication requests and vaccination records.

The clinical resources refer back to the selected Patient. For example, `Observation?patient={id}&category=laboratory` searches for that patient’s laboratory observations. The request examples and diagram below show how the responses are used.

## Requirement 3: SMART workflow and settings

**Launch type:** Patient standalone. The reviewer starts at the LabZenvora welcome page and continues to the SMART Health IT sandbox.

**Patient experience:** After a successful launch, the dashboard displays the selected synthetic patient’s available results and health information. My private-window test returned to the dashboard with laboratory results.

**How the workflow connects to the dashboard:** After the patient signs in through the sandbox, LabZenvora uses the selected patient’s available FHIR records. Patient information identifies the record, Observations supply laboratory results and history, and the other clinical resources populate Health summary. If a request fails or records are missing, the app indicates that the information was not loaded or recorded.

## Requirement 4: Accurate and understandable information

- **Results:** The app shows the test, value, unit, date, reference information and interpretation when available.
- **Flags:** Laboratory-reported flags and app comparisons are labeled separately. Comparisons use the underlying value.
- **Precision:** CBC and sodium displays retain appropriate decimals. History and health-summary values use up to four significant digits, with original precision retained when rounding would cross a compatible reference limit.
- **Missing data:** A failed request is shown as unavailable or not loaded. An empty record list does not establish that the patient has no conditions or allergies.
- **Limitations:** Some tests need laboratory-specific information. The app is educational and does not diagnose or recommend treatment.

## Requirement 5: Responsible development

**Synthetic data:** The demonstration uses synthetic records from the SMART Health IT sandbox.

**Limitations:** LabZenvora is an educational prototype. Results may be incomplete, and some interpretations require laboratory-specific information. The sharing prototype has not been independently clinically validated.

**Presentation:** I will describe the project’s actual privacy practices without exposing private information.

## Requirement 6: Kill the Clipboard

**Patient sharing:** The Health summary includes a SMART Health Link and QR-sharing prototype intended to share a digital summary and reduce repeated manual entry during intake.

**Current limitations:** The recipient experience and clinical suitability have not been independently validated. In the recording, I will show the recipient view if it works and explain any remaining limitations.

The README supports the recording. The recording must show and explain the applicable features.

## What I changed from the starter app

### Lab history and trends
- **What I changed** — I grouped observations by test and unit, added a full measurement history, a comparison table, and a graph for tests with at least two dated numeric results.
- **Why** — A single result gives patients little context about changes over time.
- **Effect** — Patients can compare past and latest measurements and see trends when comparable data is available.

### Spanish version
- **What I changed** — I added a Spanish interface alongside English and a language switch that remembers the selected language in the browser.
- **Why** — Patients may understand their health information more easily in their preferred language.
- **Effect** — Patients can switch between English and Spanish while exploring the dashboard, results and health summary.

### Redesigned dashboard
- **What I changed** — I reorganized the home page into summary cards and added shortcuts to My results, Trends and Health summary.
- **Why** — Patients need a clear starting point for finding results and navigating their health information.
- **Effect** — Patients can quickly see available tests, results with history and flagged results, then open the section they want to explore.

### Reference ranges and interpretation

- Laboratory-supplied ranges and recognized flags take priority.
- Selected adult fallback intervals use LOINC codes, age on the result date, recorded sex where applicable, and compatible units. App comparisons are labeled separately from lab-reported flags.
- Adult female examples include hemoglobin, hematocrit, red cells, creatinine, ALT and AST. The chemistry examples require method verification before automatic flagging. Sources include the University of Iowa [CBC](https://www.healthcare.uiowa.edu/path_handbook/handbook/Test299.html), [creatinine](https://www.healthcare.uiowa.edu/path_handbook/rhandbook/test530.html), [ALT](https://www.healthcare.uiowa.edu/path_handbook/handbook/test71.html) and [AST](https://www.healthcare.uiowa.edu/path_handbook/handbook/test239.html) pages.
- Selected lipid, A1c and kidney filtration results have separately labeled educational guides. These are not laboratory reference intervals or diagnoses. Kidney comparisons require indexed units.
- Some tests require local method information. For high-sensitivity troponin I the app displays **Lab-specific limit required** when a usable interpretation is unavailable. See [LOINC guidance](https://loinc.org/89579-7).
- Unsupported units or missing context can leave interpretation unavailable. Review results with the care team and use the laboratory's own interval when available.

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

## Launch and review the app

| Item | Value |
| --- | --- |
| First URL to open | [LabZenvora](https://marielagarciagonzalez88-sys.github.io/FHIR809/) |
| Sandbox | SMART Health IT R4 sandbox (`launch.smarthealthit.org`). Use synthetic patient records only. |
| Launch mode | Patient standalone launch. Patients start from LabZenvora’s welcome page. |
| Settings to enter | None for the reviewer’s normal walkthrough. Select **Sign in** to continue to the sandbox. |

### App identifier

The public client ID is `my_web_app`. It identifies LabZenvora to the SMART system, like a name tag for the application.

### Reviewer walkthrough

1. Open the starting URL. The welcome page should display **A clearer view of your lab results** and **Sign in**.
2. Select **Sign in**. The app links to its launch page. Use a synthetic patient record in the sandbox.
3. After a successful return, look for **Home**, **My results**, **Trends**, **Health summary** and **Profile**.
4. Open **My results**. Search for `718-7` and open hemoglobin if it is returned. Check the value, units, date, reference information and interpretation source.
5. Open the test history to compare measurements. **Trends** requires at least two dated numeric measurements with comparable units.
6. Open **Health summary** to review the available conditions, allergies, medication requests and immunizations. Use the language button to switch between English and Spanish.

### If a record has no results

Synthetic records vary. If hemoglobin is absent, clear the search and select another returned test. If no tests are returned, the app may show an empty state. A failed request should display a loading error. An empty list does not establish that the patient has no tests.

The launch instructions were tested in a private browser window with a synthetic patient. The dashboard and available laboratory results loaded successfully. Use synthetic data only.

## SMART on FHIR and data access

The app uses SMART on FHIR R4 patient-standalone launch. It reads the signed-in patient's record and searches for resources in that patient's context. The examples below use `{id}` for the selected patient's FHIR ID.

| Request | How the response is used |
| --- | --- |
| `GET Patient/{id}` | Displays patient identity and birth date. |
| `GET Observation?patient={id}&category=laboratory&_sort=-date&_count=100` | Displays lab results, dates, units, reference ranges and history. The app can also search observations without the category filter. |
| `GET Condition?patient={id}&_count=20` | Lists recorded conditions in the health summary. |
| `GET AllergyIntolerance?patient={id}&_count=20` | Lists returned allergy records. |
| `GET MedicationRequest?patient={id}&_count=20` | Lists medication requests. |
| `GET Immunization?patient={id}&_count=20` | Lists immunization records. |

The searches return FHIR Bundles. The app reads their entries and follows available next-page links up to five pages. The app reads patient data and does not create or modify clinical records.

### Resource relationships

Each clinical resource points back to the selected Patient. LabZenvora uses Observations for lab results and trends, and the other clinical resources for the health summary.

```mermaid
flowchart LR
  O[Observation] -->|subject| P[Patient]
  C[Condition] -->|subject| P
  A[AllergyIntolerance] -->|patient| P
  M[MedicationRequest] -->|subject| P
  I[Immunization] -->|patient| P

  O --> R[My results and trends]
  C --> H[Health summary]
  A --> H
  M --> H
  I --> H
  R --> D[LabZenvora dashboard]
  H --> D
  P -->|patient information| D
```

## Missing information and errors

- A successful empty search displays **No information recorded**.
- A failed request displays a message that the information could not be loaded.
- Missing laboratory ranges may be replaced by clearly labeled, limited examples or educational guides. Unsupported interpretations remain unavailable.
- Empty results mean no matching records were returned. They do not establish that the patient has no conditions, allergies or tests.
- If some FHIR requests fail or return incomplete pages, the dashboard warns that parts of the record may be incomplete.

## Run and host the project

This is a static HTML, CSS, and JavaScript project. There is no package installation or build step.

- `index.html`: patient dashboard, FHIR data display, laboratory result details, history charts, reference-range and interpretation logic, bilingual interface, and optional sharing.
- `launch.html`: starting page linked by **Sign in**.
- `health.html`: static hosting check.

To host a fork, enable GitHub Pages for the repository's deployment branch and update the SMART redirect URL and hosting configuration for that fork.

## Optional SMART Health Link sharing

The optional sharing feature encrypts a patient summary in the browser and uploads the encrypted content to the public SHL demo service. Anyone who obtains the required link and key may be able to read the summary. The static prototype cannot guarantee revocation or expiry. Use synthetic data only. Interoperability and clinical suitability of the generated summary have not been independently validated.

## Responsible development

LabZenvora uses synthetic patient records from the SMART Health IT R4 sandbox for educational demonstrations. This README does not contain patient credentials or access tokens.

LabZenvora is an educational prototype. It does not diagnose conditions or recommend treatment. Some laboratory results lack reference ranges or require laboratory-specific information before they can be interpreted. Missing records do not establish that a patient has no medical conditions or allergies.

The optional sharing feature has not been independently clinically validated. Use synthetic data for demonstrations.

## Project purpose

LabZenvora demonstrates how SMART on FHIR can make patient-authorized health information easier to explore. Its current focus is a clear patient dashboard, laboratory result history, cautious display of laboratory-provided and limited fallback reference ranges, patient-friendly explanations, and transparent handling of missing data.
