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
