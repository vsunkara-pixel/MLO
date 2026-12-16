# Venka Reddy Sunkara – Mortgage Loan Officer Website

A one-page, mobile-friendly website for a Philadelphia mortgage loan officer with Ensure Home Loans. Plain HTML, CSS and JavaScript, no build step.

## What's on the page
- Hero with call-to-action and quick contact card
- Loan programs: Conventional, FHA, VA, Jumbo, DSCR, Bank Statement, Non-QM, Construction / Hard Money / Commercial
- First-time buyer section: Philly First Home, PHFA, Turn the Key
- Mortgage payment calculator
- About section
- Lead capture form (Formspree)
- `preapproval.html`: 6-step pre-approval intake form (contact, loan goal, property, income, assets and credit, review). It sends to Formspree and deliberately does not ask for SSN, date of birth or account numbers. Collect those through Ensure's secure loan application.
- Footer with NMLS IDs, NMLS Consumer Access link, Equal Housing Opportunity and disclosures

## Before going live: fill in the placeholders
Search `index.html` and `preapproval.html` for these and replace them:

| Placeholder | Replace with |
|---|---|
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

## Custom domain: venkahomeloans.com
The site's canonical URL is set to `https://venkahomeloans.com/`.

1. Buy `venkahomeloans.com` from any registrar (Route 53, Namecheap, GoDaddy, Cloudflare and so on).
2. In the AWS Amplify console, open the **mlo** app → **Hosting → Custom domains → Add domain**, enter `venkahomeloans.com`, and map both the root and `www` to the `main` branch.
3. If the domain is in Route 53, Amplify sets up DNS for you. With another registrar, add the CNAME records Amplify shows (one for SSL verification, one for the site) at your registrar.
4. Wait for Amplify to show the domain as **Available**. This can take up to 24–48 hours while DNS and the SSL certificate finish.

The domain name has to follow your company's marketing rules. Get Ensure Home Loans compliance to approve it before you launch.
