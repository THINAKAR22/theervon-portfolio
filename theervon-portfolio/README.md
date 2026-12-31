# Theervon portfolio

Next.js 14 (App Router) · TypeScript · Tailwind CSS · React Three Fiber (3D hero) · Zod · Resend (email)

## Run
```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

## Before you launch
1. **Edit `src/lib/data.ts`**: your WhatsApp number, email, project details, and live/repo links.
2. **Add real screenshots** to `public/images/projects/` and set `image: "/images/projects/xyz.png"` on each project. Remove or correct any text that doesn't match your actual project.
3. **Drone Simulator** is hidden (`visible: false`). Set it to `true` only once you have permission to publish.
4. **Email**: create a Resend key, set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in Vercel project settings.
5. Set `NEXT_PUBLIC_SITE_URL` to your final domain so canonical URLs, sitemap and Open Graph are correct.
6. After deploying: add the site to Google Search Console, submit `/sitemap.xml`, and add `NEXT_PUBLIC_GA_ID` for analytics.

## Deploy
Push to GitHub → import in Vercel → add env vars → deploy.

## Notes
- The in-memory rate limiter resets between serverless instances; for stronger protection use Upstash Ratelimit or Cloudflare Turnstile.
- Budget ranges are in `BUDGETS` in `data.ts`; adjust to your pricing.
