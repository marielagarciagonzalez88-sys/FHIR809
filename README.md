# LabZenvora

Patient-facing SMART on FHIR laboratory results, trends, and International Patient Summary (IPS) sharing app (English/Spanish).

## Launch Instructions
1. **Starting URL:** Open the deployed `launch.html` page (or `index.html` and click **Sign in**).
2. **Sandbox / Launcher:** Uses the SMART Health IT R4 sandbox (`https://launch.smarthealthit.org/v/r4/sim/.../fhir`) by default for patient standalone launch.
3. **Launch Mode:** Patient standalone launch (select or sign in with a synthetic test patient when prompted).
4. **Public Configuration:** Public client ID `my_web_app` (no client secret). Redirect URI is `index.html` relative to the app root.
5. **Steps:**
   1. Open `launch.html` (or click **Sign in** on `index.html`).
   2. Complete synthetic patient sign-in on the SMART sandbox.
   3. Review **Home**, **My results**, **Trends**, **Health summary**, and **Profile**.
   4. Optionally switch language (**Español** / **English**) or create a SMART Health Link after confirming the upload prompt.
6. **Expected Result:** Patient name and birth date appear in the header, laboratory groups/tables render, and optional sections show recorded items or explicit "No information recorded" / error states.

## Requirement 1: Working App and Clear Purpose
LabZenvora helps patients review recent lab results, compare historical values and charts, filter tests, inspect an IPS-style health summary, and optionally share a SMART Health Link. It extends a basic SMART starter app with bilingual UI, LOINC grouping/reference-range provenance, trend charts, and SHL export.

## Requirement 2: FHIR Data Retrieval and Use
After authorization, `loadSummary()` reads `Patient` plus patient-scoped `Condition`, `AllergyIntolerance`, `MedicationRequest`, `Immunization`, and `Observation` (attempting `category=laboratory&_sort=-date&_count=100` with fallback and paged `next` links up to 5 pages). Observations are filtered for `entered-in-error`/cancelled statuses, expanded for CBC components when present, and grouped by code/unit.

## Requirement 3: SMART Workflow and Settings
- **Launch type:** Patient standalone (`launchOptions` encodes mode `3` for the SMART sandbox).
- **FHIR server base URL (`iss`):** Encoded SMART Health IT R4 sandbox URL; SMART endpoints are discovered via `fhirclient@3.0.1`.
- **Client ID:** `my_web_app` (identifies the public browser app; unlike a client secret or access token, it is not confidential and does not authorize API calls on its own).
- **Scopes:** `launch/patient openid fhirUser patient/Patient.read patient/AllergyIntolerance.read patient/Condition.read patient/MedicationRequest.read patient/Immunization.read patient/Observation.read`. Granted scopes depend on the authorization server/user consent.
- **Redirect URI:** `index.html` (resolved against the deployed origin; must match/be accepted by the authorization flow).
- **Authorize & Ready:** `FHIR.oauth2.authorize()` starts the OAuth2 redirect; `FHIR.oauth2.ready()` completes the code/token exchange and returns the FHIR client.

## Requirement 4: Accurate and Understandable Information
Distinguishes lab-reported interpretations from app reference-range comparisons and educational guides, avoids fabricating missing ranges, filters `entered-in-error` records, and surfaces partial/unavailable reads without turning missing allergies into "no known allergies."

## Requirement 5: Responsible Development
Uses synthetic sandbox data only. No client secrets, passwords, or bearer tokens are stored in the repository (OAuth state/tokens stay in browser session storage via `fhirclient`). Limitations include reliance on third-party CDNs, unverified lab-method dependencies for certain reference intervals, and third-party demo hosting for shared links.

## Requirement 6: "Kill the Clipboard" Feature
Generates a FHIR document `Bundle` (IPS sections: Problems, Allergies, Medications, Immunizations, Results), encrypts it client-side with `jose` (`dir`, `A256GCM`), uploads to the public `api.vaxx.link` SHL demo endpoint after confirmation, and produces a `shlink:/` viewer URL and QR code. Anyone with the link can decrypt/view the synthetic summary, and demo hosting persistence/availability is not guaranteed.
