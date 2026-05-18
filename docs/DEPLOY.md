# Deploy

This project deploys to **Vercel** without any configuration. The included
`vercel.json` sets sane security headers; everything else is auto-detected
from `next.config.ts`.

## First-time deploy (one command)

```bash
npx vercel
```

You'll be prompted to:

1. Log in (browser opens for OAuth).
2. Confirm the project root (`.`).
3. Pick a project name — suggest `tourly`.
4. Accept the detected settings (Next.js framework, `npm run build`, etc.).

Vercel returns two URLs:

- **Preview** — every push to a branch gets its own URL.
- **Production** — every push to `main` updates this.

Copy the production URL into [`README.md`](../README.md) at the top, replacing
`https://tourly.example.com`. Also paste it into the GitHub repo's
**About → Website** field.

## Environment variables

In the Vercel dashboard → **Project Settings → Environment Variables**, add:

| Name | Value | Environments |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | your production URL | Production, Preview |
| `RESEND_API_KEY` | from [resend.com](https://resend.com) (optional) | Production |
| `CONTACT_TO_EMAIL` | your email (required only if Resend key is set) | Production |

If `RESEND_API_KEY` is absent, the contact form falls back to a silent
success — fine for portfolio demos.

## Subsequent deploys

```bash
git push                  # auto-deploys preview / production
npx vercel --prod         # force production from any branch
```

## Custom domain (optional)

Vercel dashboard → **Domains** → add your domain (e.g. `tourly.dev`). Vercel
issues a free TLS certificate automatically. Update `NEXT_PUBLIC_SITE_URL` to
match, then redeploy so the sitemap and OG tags pick it up.
