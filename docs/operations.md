# Operations and external setup

These are the steps that cannot be completed from the repository alone. They
cover the live Vercel project, DNS, the contact-form relay and legal review.

## 1. Vercel environment variables

Set these in Vercel → Project → Settings → Environment Variables (Production
and Preview as appropriate), then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin, e.g. `https://pragadeeswaran.com`. |
| `FORMSPREE_FORM_ID` | Required for contact form | Formspree form ID; create a form at https://formspree.io and copy the ID from `https://formspree.io/f/<id>`. |
| `TURNSTILE_SECRET_KEY` | Strongly recommended | Cloudflare Turnstile server secret; enables server-side token verification for the AI terminal. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Strongly recommended | Cloudflare Turnstile public site key; renders the widget in the AI terminal. |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Strongly recommended | Shared rate limiting across serverless instances. Also accepts the Vercel Marketplace names `KV_REST_API_URL` / `KV_REST_API_TOKEN`. Without it, limits fall back to per-instance memory. |
| `OPS_ALERT_WEBHOOK_URL` | Recommended | Slack or Discord incoming webhook for contact/terminal failure alerts (no message bodies or prompts are sent). |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | GA4 measurement ID; loads only after consent. |
| `GROQ_API_KEY` / `GROQ_MODEL` | Optional | Enables AI answers in the terminal. |
| `TERMINAL_API_KEY` | Optional | Shared secret for server-to-server terminal calls. |
| `REVALIDATE_SECRET` | Optional | Header secret (`x-revalidate-secret`) for `/api/revalidate`. |

To set up Upstash, add **Upstash for Redis** from the Vercel Marketplace and
connect it to the project; it injects `KV_REST_API_URL` and
`KV_REST_API_TOKEN`, which the rate limiter accepts directly. Alternatively,
create a database in the Upstash console and set
`UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` manually. Redeploy
after adding the variables.

## 2. Cloudflare Turnstile (AI terminal anti-spam)

1. In the Cloudflare dashboard, go to **Turnstile → Add widget**.
2. Add hostnames `pragadeeswaran.com` and `www.pragadeeswaran.com` (and your
   preview hostname if you want the widget on previews).
3. Copy the **Site Key** into `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the **Secret
   Key** into `TURNSTILE_SECRET_KEY` in Vercel.
4. Redeploy and ask the terminal one question on the live site. Set both keys
   together: without both, the widget is not rendered and `/api/terminal` skips
   verification, relying only on origin checks and rate limiting. Setting only
   the secret causes terminal requests to fail verification. The contact form
   does not use Turnstile; it relies on same-origin checks, the honeypot,
   IP-keyed rate limiting and Formspree's spam filtering.

The Content-Security-Policy in `next.config.ts` already allows
`https://challenges.cloudflare.com` for scripts, frames and connections.

## 3. Formspree and the contact-form test

1. Create a form at https://formspree.io using the destination inbox, verify
   the email address, and copy the form ID from its endpoint
   `https://formspree.io/f/<id>`. Set it as `FORMSPREE_FORM_ID` in Vercel
   (Production, Preview and Development), then redeploy.
2. The contact API posts to `https://formspree.io/f/<id>` with `name`,
   `email`, `message`, `_subject` and `_replyto`. FormSubmit was removed
   because its domain went offline in December 2026; Web3Forms was rejected
   because its API returns a Cloudflare challenge to server-side requests.
3. From the live site, send one test message using an address you control and
   confirm:
   - the message arrives in the destination inbox (check spam too),
   - replying goes to the sender's address.
4. If nothing arrives, check Vercel function logs for `[contact]` errors and
   the `OPS_ALERT_WEBHOOK_URL` channel. The API only returns success after
   Formspree accepts the request; it cannot prove inbox placement.
5. Formspree stores submissions in its dashboard until you delete them (the
   Free dashboard shows the last 30 days, but older submissions are retained).
   Delete them periodically, and no later than the 24-month retention period
   stated in the privacy note.

## 4. DNS and email authentication

The apex domain currently has `v=spf1 -all` and no MX record, which is fine if
you do not send or receive mail at `@pragadeeswaran.com` (contact is via Gmail).
It has no DMARC record. Add a DMARC TXT record at your DNS provider:

- Name: `_dmarc`
- Type: `TXT`
- Value (monitor first): `v=DMARC1; p=none; rua=mailto:pragadees1323@gmail.com`
- After reviewing reports, tighten to `p=quarantine` or `p=reject` as appropriate.

Optional: add a CAA record restricting certificate issuance to your hosting/CDN
providers. Do not add an MX record unless you intend to receive mail on the
apex domain.

## 5. Search Console and legacy domain

- Verify `pragadeeswaran.com` in Google Search Console (the HTML verification
  file and meta tag are already present) and submit
  `https://pragadeeswaran.com/sitemap.xml`.
- Use **Settings → Change of address** for `pragadeesportfolio.vercel.app` if
  Search Console still treats the old host as a separate property, and request
  reindexing of the new domain.
- `www.pragadeesportfolio.vercel.app` cannot get a `*.vercel.app` certificate
  because it is a two-level subdomain; its redirect rule has been removed. Keep
  sharing only `pragadeeswaran.com` links.

## 6. Legal review

The privacy note covers controller identity, purposes and lawful bases,
recipients and international transfers, retention, UK GDPR/EEA rights, ICO
complaints, India DPDP rights and grievance contact, cookies/local storage and
consent. It was reviewed internally against the implementation (including the
Formspree, Turnstile, Upstash, GA-consent and localStorage flows), but it is
not legal advice. Have a UK/India-qualified adviser confirm it matches your
actual arrangements, especially:

- the providers that are actually enabled in Vercel (Upstash, Turnstile,
  Formspree, Gmail/Google Workspace, Groq),
- whether the 24-month contact retention period (and periodic Formspree
  submission deletion) is appropriate,
- the PECR position for always-on, cookieless Vercel Analytics/Speed Insights
  and the `theme`/`analytics-consent` localStorage entries,
- any DPDP notice/consent formalities required for your audience.

## 7. Post-deploy verification checklist

- [ ] `npm run check` and `npm run test:e2e` pass in GitHub Actions.
- [ ] Live `/privacy` shows the new sections and the contact form links to it.
- [ ] Contact form sends successfully through Formspree.
- [ ] Terminal shows the Turnstile widget before an AI answer and responds after verification.
- [ ] `curl -I https://pragadeeswaran.com/` shows the expanded CSP.
- [ ] Lighthouse mobile/homepage and accessibility checks are re-run after deploy.
- [ ] JSON-LD on `/` no longer lists Heriot-Watt under `alumniOf`.
