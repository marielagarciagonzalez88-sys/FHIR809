# LabZenvora

Your results. Your health. Your clarity.

Patient-facing SMART on FHIR R4 educational prototype for GitHub Pages. Displays patient identity, recent measurements, laboratory-category Observations and an educational patient summary draft. Laboratory observations are not complete DiagnosticReport documents.

## Run

Open https://marielagarciagonzalez88-sys.github.io/FHIR809/ and sign in with a synthetic SMART Health IT sandbox patient. Static HTML, CSS and JavaScript only. No backend or build step.

## Files

- index.html: dashboard, read-only FHIR requests, draft summary and encrypted sharing.
- launch.html: SMART OAuth launch.
- health.html: hosting check.

## Sharing

Use synthetic data only. Create health link downloads an encrypted file and displays a direct-file link. Manually publish only the encrypted file at the repository root if needed. No automatic upload. Anyone with the link can decrypt the file; GitHub Pages cannot enforce revocation or expiry. IPS and SHL interoperability are not validated. Do not use real patient data.
