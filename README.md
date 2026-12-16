# Venka Reddy Sunkara – Mortgage Loan Officer Website

A one-page, mobile-friendly website for a Philadelphia mortgage loan officer with Ensure Home Loans. Plain HTML, CSS and JavaScript, no build step.

## What's on the page
- Hero with call-to-action and quick contact card
- Loan programs: Conventional, FHA, VA, Jumbo, DSCR, Bank Statement, Non-QM, Construction / Hard Money / Commercial
- First-time buyer section: Philly First Home, PHFA, Turn the Key
- Mortgage payment calculator
- About section
- Lead capture form (Formspree)
- Footer with NMLS IDs, NMLS Consumer Access link, Equal Housing Opportunity and disclosures

## Before going live: fill in the placeholders
Search `index.html` for these and replace them:

| Placeholder | Replace with |
|---|---|
| `[YOUR-NMLS-ID]` (3 places) | Your individual NMLS number |
| `[YOUR LICENSED STATES]` | States where you hold your own MLO license (the company's 29 states are already listed) |
| `YOUR_FORM_ID` | Your Formspree form ID (free at formspree.io) so leads reach your inbox |

Add a headshot at `assets/headshot.jpg` (square, at least 600×600). Until then, your initials show instead.

Have Ensure Home Loans' compliance team review the page before publishing. Most lenders require approval of loan officer marketing.

## Preview locally
Open `index.html` in a browser.

## Publish free with GitHub Pages
Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site appears at `https://vsunkara-pixel.github.io/MLO/` within a minute or two. GitHub Pages on a free account requires the repo to be public.

## Deploying on a host with a build step (AWS Amplify, Netlify, Vercel)
`npm run build` copies the site into `dist/`. Use these settings:
- Install command: `npm install`
- Build command: `npm run build`
- Output / publish directory: `dist`

`amplify.yml` already sets these for AWS Amplify.
