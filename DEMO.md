# LabZenvora demo walkthrough

Use a synthetic patient in the SMART Health IT R4 sandbox. A short screen recording can follow this order.

## 1. Introduce the app

Open the GitHub Pages URL and explain:

> LabZenvora is a patient-facing SMART on FHIR R4 learning app. It helps a patient see lab results and compare numeric results over time. It displays the server's values without diagnosing them.

Point out the English/Spanish switch. Show the landing page's purpose and sign-in action.

## 2. Show SMART launch settings

Open `launch.html` in the repository while recording. Show:

- `launchOptions` and the encoded SMART Health IT R4 sandbox URL.
- `FHIR.oauth2.authorize(...)`.
- `clientId`, patient read scopes, and `redirectUri: "index.html"`.

Explain that the sandbox is configured for patient-standalone sign-in and returns to the app after authorization. Do not display or share authorization tokens.

## 3. Sign in and explain FHIR context

Return to the app and sign in with a synthetic sandbox patient. In `index.html`, show:

- `FHIR.oauth2.ready()` restoring the authorized client.
- `client.patient.id` setting the patient context.
- `search()` constructing the patient-scoped FHIR searches.
- `readPages()` reading `Bundle.entry[].resource` and following a next page.
- The resource list: Patient, Condition, AllergyIntolerance, MedicationRequest, Immunization, and Observation.

Explain that laboratory results come from laboratory-category Observations. The app uses the patient's ID for each search so it displays the signed-in patient's records.

## 4. Demonstrate the feature

On the dashboard, show:

- Patient identity and the lab-results section.
- A test with multiple numeric values: latest value, trend graph, and the expandable table of earlier dates, values, reference ranges, and statuses.
- A result without a numeric quantity, if the sandbox patient has one: it can appear in the table but is not plotted.
- The Problems, Allergies, Medications, and Immunizations cards.
- The language switch after sign-in.

Explain the change from the starter app: the dashboard now groups information more clearly and adds a bilingual history graph. The graph helps compare values; it does not indicate a diagnosis.

## 5. Explain missing information

Point to the empty-state behavior in `fillList()` and `renderResultHistory()`. A successful empty search says no information is recorded. A failed FHIR request says the information could not be loaded. An empty allergy list is not presented as “no known allergies.”

## Recording notes

Use synthetic data only. Keep the recording accessible to reviewers (for example, an unlisted video with the link shared through the required submission channel). Show only the relevant source sections; there is no need to read the entire file. The optional health-link sharing feature is not needed to demonstrate the core requirements.
