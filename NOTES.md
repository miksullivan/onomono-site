# Notes / TODO

## Confirmation email: fix and check later

- The on-page "Email preview" block (a mock of the confirmation email under the receipt on the order-confirmed page) has been removed. Only the preview block went; the rest of the confirmation page is unchanged.
- The mock was not the real email, so the real one still needs attention: it needs to be fixed and checked.
- A real email may be sent via Resend (the Vercel project has RESEND keys). Whoever picks this up should confirm which email is actually sent, and how it looks (light and dark mode, mobile and desktop).
- The email template source in `emails/` and the dead `.mailwrap` / `.mail*` styles in `styles.css` (left in place to keep this change minimal) can be reviewed at the same time.

## Finding: no confirmation email is sent today

- Resend is only used by `api/subscribe.js` (newsletter signup, adds contacts to a segment). Nothing in the repo sends a transactional email.
- The Stripe work (PR 70) passes `customer_email` to Checkout in `api/checkout.js`, and there is no webhook and no send call. The page text "A confirmation email will be sent to ..." is therefore not true yet.
- Stripe's own receipt emails are not sent for test-mode payments, so a test order will not produce any email.
- To fix: send the email from a Stripe `checkout.session.completed` webhook (or from `api/session.js` on success) using Resend, and base the template on `emails/`.

## Checkout tidy-up checklist (do once real products are added)

- [ ] Confirmation email: send via a Stripe `checkout.session.completed` webhook plus Resend, using the template in `emails/`. Check it in light and dark mode, mobile and desktop.
- [ ] Confirmation page: fix the text (it promises an email that isn't sent yet) and the layout (Mike is doing the layout himself).
- [ ] Prices: look them up on the server from the product catalogue instead of trusting what the browser sends.
- [ ] Go live: switch from the Stripe sandbox to a live account, live keys and a live webhook secret in Vercel.
- [ ] Payment methods: choose which methods Stripe shows (cards, Apple Pay, Google Pay, etc.).
- [ ] Orders and fulfilment: store order records and decide how orders get picked, packed and shipped.
- [ ] VAT and tax: decide on tax handling (e.g. Stripe Tax) and show it correctly.
- [ ] Non-UK shipping: add rates and countries beyond the UK.
- [ ] Remove the simulated checkout fallback so a failed Stripe call can't look like a successful order.
- [ ] Products: replace the demo products and stock levels with real ones.
