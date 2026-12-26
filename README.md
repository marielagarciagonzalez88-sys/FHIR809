# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a bilingual (English/Spanish), patient-facing SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox and presents laboratory results and other patient-linked health information in a patient-friendly dashboard.

**Live app:** [Open LabZenvora](https://marielagarciagonzalez88-sys.github.io/FHIR809/)  
**Repository:** [FHIR809 on GitHub](https://github.com/marielagarciagonzalez88-sys/FHIR809)

> **Educational prototype only.** Use synthetic sandbox data. LabZenvora does not diagnose, recommend treatment, or replace advice from a healthcare professional. Always review laboratory results with your care team.

## What I changed from the starter app

### Lab history and trends
- **What I changed** — I grouped observations by test and unit, added a full measurement history, a comparison table, and a graph for tests with at least two dated numeric results.
- **Why** — A single result gives patients little context about changes over time.
- **Effect** — Patients can compare past and latest measurements and see trends when comparable data is available.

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

- **Starting URL** — [LabZenvora](https://marielagarciagonzalez88-sys.github.io/FHIR809/)
- **Sandbox** — SMART Health IT R4
- **Launch type** — Patient standalone
- **Test data** — Synthetic patient records only

### Reviewer walkthrough

1. Open the starting URL. The welcome page should display **A clearer view of your lab results** and **Sign in**.
2. Select **Sign in**. The app links to its launch page. Use a synthetic patient record in the sandbox.
3. After a successful return, look for **Home**, **My results**, **Trends**, **Health summary** and **Profile**.
4. Open **My results**. Search for `718-7` and open hemoglobin if it is returned. Check the value, units, date, reference information and interpretation source.
5. Open the test history to compare measurements. **Trends** requires at least two dated numeric measurements with comparable units.
6. Open **Health summary** to review the available conditions, allergies, medication requests and immunizations. Use the language button to switch between English and Spanish.

### If a record has no results

Synthetic records vary. If hemoglobin is absent, clear the search and select another returned test. If no tests are returned, the app may show an empty state. A failed request should display a loading error. An empty list does not establish that the patient has no tests.

The public landing page has been checked. A complete sandbox launch and return to a populated dashboard still needs an end-to-end check before submission. Use synthetic data only.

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

```text
Observation       -- subject --> Patient
Condition         -- subject --> Patient
AllergyIntolerance -- patient --> Patient
MedicationRequest -- subject --> Patient
Immunization      -- patient --> Patient
```

## Missing information and errors

- A successful empty search displays **No information recorded**.
- A failed request displays a message that the information could not be loaded.
- Missing laboratory ranges may be replaced by clearly labeled, limited examples or educational guides. Unsupported interpretations remain unavailable.
- Empty results mean no matching records were returned. They do not establish that the patient has no conditions, allergies or tests.
- If some FHIR requests fail or return incomplete pages, the dashboard warns that parts of the record may be incomplete.

## Requirement 5: Responsible development

LabZenvora uses synthetic patient records from the SMART Health IT sandbox for education and demonstration. Use synthetic data only in this public prototype.

The app reads clinical records without changing them. It helps patients explore results and trends, and it does not diagnose conditions, recommend treatment, or replace a healthcare professional.

Some records lack values, reference ranges, or interpretation flags. The app distinguishes lab-reported information from educational comparisons and explains when a lab-specific range, specimen, or unit needs confirmation. An empty section does not prove that a patient has no conditions or allergies.

The optional sharing feature is a demonstration. Its interoperability and clinical suitability have not been independently validated.

### Recording demonstration

1. Show the synthetic patient's dashboard and explain the educational purpose.
2. Open a result with a lab-provided range or a clearly labeled app comparison. Explain the difference.
3. Show a result with missing context, such as a test requiring a lab-specific limit. Explain why the app does not guess.
4. Open the health summary and explain that missing records do not establish that the patient has no conditions or allergies.
5. If demonstrating sharing, explain that the feature is a prototype and its clinical suitability has not been independently validated.

Suggested narration

> “LabZenvora uses synthetic sandbox records. It helps patients review results and trends. The app separates lab-reported information from educational comparisons. When a range or clinical context is missing, it explains the limitation. It does not diagnose or recommend treatment.”

## Run and host the project

This is a static HTML, CSS, and JavaScript project. There is no package installation or build step.

- `index.html`: patient dashboard, FHIR data display, laboratory result details, history charts, reference-range and interpretation logic, bilingual interface, and optional sharing.
- `launch.html`: starting page linked by **Sign in**.
- `health.html`: static hosting check.

To host a fork, enable GitHub Pages for the repository's deployment branch and update the SMART redirect URL and hosting configuration for that fork.

## Optional SMART Health Link sharing

The optional sharing feature encrypts a patient summary in the browser and uploads the encrypted content to the public SHL demo service. Anyone who obtains the required link and key may be able to read the summary. The static prototype cannot guarantee revocation or expiry. Use synthetic data only. Interoperability and clinical suitability of the generated summary have not been independently validated.

## Project purpose

LabZenvora demonstrates how SMART on FHIR can make patient-authorized health information easier to explore. Its current focus is a clear patient dashboard, laboratory result history, cautious display of laboratory-provided and limited fallback reference ranges, patient-friendly explanations, and transparent handling of missing data.
