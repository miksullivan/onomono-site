# Notes / TODO

## Confirmation email: fix and check later

- The on-page "Email preview" block (a mock of the confirmation email under the receipt on the order-confirmed page) has been removed. Only the preview block went; the rest of the confirmation page is unchanged.
- The mock was not the real email, so the real one still needs attention: it needs to be fixed and checked.
- A real email may be sent via Resend (the Vercel project has RESEND keys). Whoever picks this up should confirm which email is actually sent, and how it looks (light and dark mode, mobile and desktop).
- The email template source in `emails/` and the dead `.mailwrap` / `.mail*` styles in `styles.css` (left in place to keep this change minimal) can be reviewed at the same time.
