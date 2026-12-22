# Jack Ciesielski — Regulatory Compliance & Filing Consulting

One-page consulting site for Jack Ciesielski, an independent Life, Health & Disability Insurance Regulatory Compliance & Filing Consultant.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Inquiry form

The consultation form validates Name, Company, Email, Service / Filing Need, and Message in the browser, then posts the inquiry as JSON to Jack's Formspree endpoint. `NEXT_PUBLIC_FORM_ENDPOINT` can override that URL. See [DEPLOY.md](DEPLOY.md).

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — run ESLint
