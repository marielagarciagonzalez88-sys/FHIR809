# LabZenvora

**Your results. Your health. Your clarity.**

LabZenvora is a patient-facing, bilingual SMART on FHIR R4 educational prototype. It connects to a synthetic patient in the SMART Health IT sandbox, displays patient-linked health information, and plots laboratory result history. It is a static GitHub Pages app with no backend or build step.

> **Educational use only.** Use synthetic sandbox data. This app does not diagnose or replace advice from a care team. Laboratory Observations are not complete DiagnosticReport documents.

## What the app does

1. Starts a SMART patient-standalone authorization flow.
2. Reads the signed-in patient and patient-linked Conditions, AllergyIntolerances, MedicationRequests, Immunizations, and laboratory-category Observations.
3. Shows the latest lab result for each test and a line graph of numeric results over time. Earlier values, dates, reference ranges, and statuses are available in a table.
4. Groups other patient information into separate sections and supports English and Spanish.
5. Shows a different message when a resource request fails than when the server successfully returns no records.

Graphs use numeric `Observation.valueQuantity` values. Results without numeric quantities remain readable in the history table but cannot be plotted. The app presents values and reference ranges as returned by the server; it does not assign a diagnosis.

## Run the app

Open the GitHub Pages site:

<https://marielagarciagonzalez88-sys.github.io/FHIR809/>

Choose **Sign in** and select a synthetic patient in the SMART Health IT R4 sandbox. The sandbox returns the browser to `index.html`. The language selection is saved in the browser and is shared with the sign-in page.

The repository uses static HTML, CSS, and JavaScript. There is no install or build command. To host a fork, enable GitHub Pages for its deployment branch and update the repository URL as needed.

## SMART launch and FHIR requests

`launch.html` calls `FHIR.oauth2.authorize` with the public sandbox client ID, the app's `index.html` redirect, and patient read scopes. The encoded sandbox simulator options select R4 and patient-standalone launch mode. The requested scopes are:

- `launch/patient`, `openid`, `fhirUser`
- `patient/Patient.read`
- `patient/Condition.read`
- `patient/AllergyIntolerance.read`
- `patient/MedicationRequest.read`
- `patient/Immunization.read`
- `patient/Observation.read`

After authorization, `FHIR.oauth2.ready()` restores the SMART client. The app reads the patient with `client.patient.read()` and uses `client.patient.id` as the patient context for each search:

| FHIR resource | Search used | Where it appears |
| --- | --- | --- |
| Patient | SMART patient context | Patient overview |
| Condition | `Condition?patient={id}` | Problems |
| AllergyIntolerance | `AllergyIntolerance?patient={id}` | Allergies |
| MedicationRequest | `MedicationRequest?patient={id}` | Medications |
| Immunization | `Immunization?patient={id}` | Immunizations |
| Observation | `Observation?patient={id}&category=laboratory&_sort=-date` | Latest results and history |

FHIR search responses are Bundles. The app reads each Bundle's `entry[].resource` values and follows available `next` links for result history. FHIR data is read in the signed-in patient's context.

## Missing data and errors

An empty successful search displays **“No information recorded.”** A failed search displays **“Could not load this information. Please try again later.”** The same distinction is used for laboratory results and is translated into Spanish. An empty allergy list is never labeled “no known allergies.” Missing reference ranges and result statuses are labeled as not provided or not stated.

## Changes from the starter app

The app was expanded into a patient results dashboard:

- Added a numeric result-history graph for each test with multiple results, plus a table of earlier records.
- Added an English/Spanish switch that also works on the sign-in page.
- Reorganized the dashboard so lab results are prominent and supporting health information is grouped into clear cards.
- Distinguished empty FHIR results from failed requests.

These changes help patients compare values over time and make the information easier to scan. They do not change the underlying FHIR values or claim to interpret them.

## Source map

- `launch.html`: SMART OAuth authorization, sandbox settings, scopes, and redirect.
- `index.html`: patient-context FHIR requests, JSON Bundle handling, bilingual dashboard, history chart, and optional encrypted health link.
- `health.html`: static hosting check.
- `DEMO.md`: concise recording walkthrough showing the launch, requests, feature, and code changes.

## Optional sharing

The **Create health link** feature encrypts the summary in the browser and uploads the encrypted file to the public SHL demo service. Anyone who obtains the link/key can decrypt it; the static app cannot enforce revocation or expiry. Use synthetic data only. Interoperability of the generated IPS/SHL is not validated. Sharing is optional and is not required for the app's core lab-history feature.

## Requirement walkthrough

The app demonstrates SMART launch, scoped patient-context FHIR reads, a meaningful use of the returned data (lab history visualization), a substantive change to the starter app, and explicit handling of missing information. See `DEMO.md` for an order to show those pieces and explain why the graph and dashboard were added.

## Data validation and automated checks

The browser app performs lightweight structural checks before processing FHIR responses:
- A Patient response must identify itself as a `Patient` resource.
- Search responses must be FHIR `Bundle` resources with resource entries.
- A structural validation failure is treated as a failed request, not an empty result.

These checks are not a substitute for validation against the FHIR R4 specification or implementation-guide profiles. Formal conformance testing requires a FHIR validator and the applicable profiles.

## SMART Health Link / document export

The optional sharing workflow creates a document Bundle with a Composition and UUID-based `urn:uuid:` references. Source sandbox resources are cloned before IDs are assigned, so the in-memory patient record is not mutated. Empty sections use the HL7 list-empty-reason `unavailable` code rather than implying that the patient has no known condition or allergy. The generated Bundle is structurally checked before encryption.

This is a demonstration export, not a claim of certified IPS conformance or production SHL interoperability. Anyone with the complete link and key may read the summary. Use synthetic data only.

## Run automated tests

Install a current Node.js LTS release, then run:

```bash
node --test
```

The tests cover resource type and ID checks, valid and invalid Bundles, empty search results, UUID-based document references, and source-resource immutability. They do not test live SMART authorization or prove full FHIR profile conformance.
