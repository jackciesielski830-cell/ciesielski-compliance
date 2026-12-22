# Deploy on Vercel

The consultation form is already connected to Jack's Formspree endpoint. No environment variables are required for a normal deploy.

## 1. Import the repository

In Vercel, choose **Add New… → Project** and import this Git repository. Leave the framework preset as **Next.js**.

## 2. Deploy

Click **Deploy**. Vercel runs `npm run build`. The form posts inquiries as JSON to `https://formspree.io/f/moewkzjb`.

## Optional override

Set `NEXT_PUBLIC_FORM_ENDPOINT` only if you want a different Formspree, Web3Forms, or JSON endpoint, then redeploy. An empty value still uses the pre-configured Formspree URL.

`NEXT_PUBLIC_CONTACT_EMAIL` is unused while the form endpoint is active. Do not commit a personal address.
