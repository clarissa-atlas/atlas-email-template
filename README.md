# Atlas Email Template

A standalone static email-signature generator using the supplied Atlas logo and updated horizontal layout: logo, vertical divider, name, title, email and optional phone on the same row with a pipe separator, and underlined website on the last row. No framework, package install, database, ChatGPT service, API key, or build step is needed. The form runs in the employee's browser; the entered details are not saved or sent to a server by this application.

## Host with GitHub Pages

1. Create a public repository on GitHub named `atlas-email-template` (preferably under your Atlas organization).
2. Upload the contents of this folder directly to the repository root — not the ZIP or a nested folder. Make sure `index.html` is at the root.
3. Open the repository's Settings, then Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/(root)`, then save.
6. Wait for GitHub to publish the site. The typical project URL is `https://YOUR-ACCOUNT.github.io/atlas-email-template/`. Use the actual URL shown in Settings → Pages.
7. Open the published site and send yourself a test email after copying the signature into Gmail.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Files

- `index.html` — interface, styles and instructions
- `app.js` — live preview, validation, reset, and rich HTML/plain-text clipboard copying
- `atlas-logo.png` — original logo asset; hosted signatures use its absolute HTTPS URL
- `atlas-signature-logo.png` — 171 × 60 PNG for manual Gmail insertion
- `.nojekyll` — tells GitHub Pages to serve the static files directly

## Local preview

Open `index.html` to preview the generator. Clipboard access from a local file varies by browser. For the final copy/paste test, use the published HTTPS website.

## Signature sizing

The signature uses 12 px Arial text, 15 px line height, a 171 × 60 px logo, and 18 px spacing on either side of the 1 px #A0A0A0 gray divider. The logo height matches the standard four-line contact block (4 × 15 px = 60 px). Long details that wrap may increase the contact block height. The generator preview and copied HTML use the same dimensions. After updating the hosted site, employees must copy and paste the new signature into Gmail to replace their previously saved version.

## Maintain the signature

Keep the public logo URL available for the lifetime of installed signatures. Moving the repository, removing the file or changing the domain may break logo images in previously installed signatures. Gmail and other mail clients may alter pasted formatting or block remote images; the generator includes a downloadable exact logo and troubleshooting steps.

The GitHub Pages website is public when published using a public repository. The package contains no employee contact information.
