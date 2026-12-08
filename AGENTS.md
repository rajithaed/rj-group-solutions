## Imported website
- Keep imported page markup and state handlers in their route files and preserve captured CSS separately; this maintains source layout fidelity.
- Store source/preview control observations under `.site-import/observations`; unresolved external form delivery must never display a success confirmation.
- Keep service descriptions in a browser-safe shared module so the rebuilt overview and service pages use one consistent catalogue.
- Rebuilt pages share the SiteShell navigation/footer and the browser-safe service catalogue; retain captured import CSS and assets separately as source reference.
