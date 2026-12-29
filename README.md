# NOVA HUB

A responsive, static-first all-in-one digital playground built with plain HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a modern browser. No build step or package installation is required.

## Deploy free
1. Create a GitHub repository and upload `index.html`, `styles.css`, and `app.js`.
2. In repository Settings → Pages, choose deploy from the main branch/root.
3. GitHub Pages will provide a public URL. Replit static hosting or another static host also works.

## Functional in this starter
- Responsive navigation and dark/light theme toggle
- Daily creative challenge
- Local image preview, browser-side filter effects and PNG download
- Caption generator using local templates
- Number memory, reaction test and trivia mini-games
- Would-you-rather prompts, story starters and facts
- Browser-generated tone
- Word and character counter, QR code generation (uses a third-party online QR endpoint), calculator and focus timer
- Random discovery cards

## Important limits
- The image playground currently applies simple visual filters; it is not a full timeline video editor.
- AI caption generation is template-based, not connected to an AI model.
- Multiplayer, cloud saves, user accounts, advanced video processing, hosted AI generation and payment features need backend services and may have ongoing costs.
- No ad network is installed. Advertising requires eligibility, a privacy policy/cookie disclosures where applicable, and an approved publisher account. As the site owner is under 18, a parent/guardian should handle any ad/payout account and legal/payment setup.
- The QR generator contacts `api.qrserver.com` when used. Other features run locally in the browser.

## Next build phase
Add a real video-processing pipeline (e.g. FFmpeg.wasm with performance testing), backend/API for AI, user accounts and safe cloud storage, moderation and privacy controls, then monetisation after real traffic and policy compliance.
