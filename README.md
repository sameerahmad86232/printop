# PrintPop

Mobile friendly print shop kiosk prototype. The static interface supports service selection, upload UI, print settings and QR presentation.

## Run locally

```sh
npm ci
npm start
```

## Vercel deployment

The Vercel deployment serves the static customer interface only. Order processing and print submission in the local Express/CUPS server (`server.js`) require a separate persistent backend and a computer at the print shop connected to the USB printer. Do not set Stripe live keys until that backend and job storage are implemented and verified. The QR code points to the deployed site.

To deploy automatically from GitHub, import this repository into Vercel, or add repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` for the included GitHub Actions workflow.

This is a prototype. The current static deployment does not accept uploads, process payments, or print orders.
