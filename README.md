# Beaumont Paving

Commercial asphalt paving lead-generation site for Beaumont, TX and the Golden Triangle. Target domain: `beaumontpaving.com`. The site is ready to publish as a public quote and service site.

Beaumont Paving is presented as a commercial quote and referral service that connects property owners with Southeast Texas paving crews. The site does not publish customer reviews, ratings, license numbers, or a street address, and it does not claim to be a paving contractor.

## Phone and brand

Change the tracking number, brand, and domain in `src/config/site.ts`.

## Quote requests

`POST /api/leads` validates the form and stores the request. Leads are not listed on a public page.

Storage, in order:

- Postgres when `DATABASE_URL` is set.
- Otherwise the private Vercel Blob store when `BLOB_READ_WRITE_TOKEN` or `BLOB_STORE_ID` is set. Each lead is saved as a private JSON blob at `leads/<createdAt>-<id>.json`.
- Otherwise the local PGlite database. That local store is for development. It is not durable in production.

If `LEAD_WEBHOOK_URL` is set, the saved request is forwarded to that URL. Set `LEAD_WEBHOOK_SECRET` to send `Authorization: Bearer <secret>` with that forward. The webhook is optional: quote requests are still saved when it is unset.

The honeypot field and the per-IP rate limit still apply. A filled honeypot returns success and does not save or notify.

## Quote alerts

After a quote request is saved, the site can email Dan and, optionally, send a text. Alert delivery is separate from saving. If email or SMS fails, is slow, or is not configured, the request stays saved and the form still succeeds for the visitor.

Email uses the [Resend](https://resend.com) HTTP API. The free Resend plan is enough for quote alerts and works from a Vercel Hobby deployment. SMS is optional and uses the [Twilio](https://www.twilio.com) Messages API.

No provider keys belong in the repo. Set them in the Vercel project environment, then redeploy.

### Email variables

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key. |
| `LEAD_NOTIFY_EMAIL` | Inbox that receives the alert. Set this to `dangoffutt@msn.com`. Separate multiple addresses with commas. |
| `LEAD_NOTIFY_FROM` | Sender. Set this to `Beaumont Paving <quotes@beaumontpaving.com>` after the domain is verified in Resend. |
| `RESEND_API_URL` | Optional. Leave unset to use `https://api.resend.com/emails`. |

The alert goes to Dan. Its Reply-To is the customer's email, so the customer details are easy to find in the message. The body shows the customer's email and phone at the top. Dan replies to the customer himself from the separate `quotes@beaumontpaving.com` mailbox. The site does not receive or relay those replies.

The email also includes the name, company or property, service, project size, city, details, and time submitted.

### SMS variables

Set all four to enable texts. Leave them unset to send email only.

| Variable | Purpose |
| --- | --- |
| `TWILIO_ACCOUNT_SID` | Twilio account SID. |
| `TWILIO_AUTH_TOKEN` | Twilio auth token. |
| `TWILIO_FROM_NUMBER` | Twilio sending number in E.164 format, for example `+14095550100`. |
| `LEAD_NOTIFY_PHONE` | Dan's mobile number in E.164 format, for example `+14092577044`. |
| `TWILIO_API_BASE` | Optional. Leave unset to use `https://api.twilio.com`. |

### Setup before alerts can be delivered

1. Create a free Resend account.
2. Add `beaumontpaving.com`, or a subdomain such as `alerts.beaumontpaving.com`, and publish the DNS records Resend shows until the domain is verified.
3. Create a Resend API key.
4. In the Vercel project, add these for Production:
   - `RESEND_API_KEY`
   - `LEAD_NOTIFY_EMAIL` = `dangoffutt@msn.com`
   - `LEAD_NOTIFY_FROM` = `Beaumont Paving <quotes@beaumontpaving.com>`
5. Redeploy the production site.
6. Submit a quote request and confirm the alert arrives at `dangoffutt@msn.com` from `Beaumont Paving <quotes@beaumontpaving.com>`. Until the domain is verified, Resend only delivers from `beth.t@example.com` to the Resend account email.
7. Reply to the customer from the `quotes@beaumontpaving.com` mailbox, using the email and phone in the alert.

Optional text alerts:

1. Create a Twilio account and get a sending number that can send SMS to US mobiles.
2. On a trial account, verify Dan's mobile number in Twilio before the first text.
3. Add `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `TWILIO_FROM_NUMBER`, and `LEAD_NOTIFY_PHONE` in Vercel, then redeploy.

Existing production storage still needs `BLOB_READ_WRITE_TOKEN` (or `DATABASE_URL`). Those variables do not send alerts.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
```

Local development uses `.pglite/`. Do not commit that folder.
