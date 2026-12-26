# AmbrinaCaptures

The website for AmbrinaCaptures, a woman-owned creative production company in Phoenix, Arizona:
sports filmmaking, editing, photography and storytelling.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Motion. Hosted on Netlify.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (run before pushing)
npm run lint
```

## Where to edit things

Everything you'd normally change lives in `src/content/`. You shouldn't need to touch the page files.

| File | What it controls |
| --- | --- |
| `src/content/site.ts` | Contact email, Instagram, location, navigation, brand lines, the philosophy quote, and the "Trusted inside the game" credibility list |
| `src/content/projects.ts` | Every project on the Work page and home page, and each case study |
| `src/content/service-pages.ts` | The search pages at `/services/...`: tournaments, mixtapes, flag football, brand video. The rules for adding one are at the top of the file |
| `src/content/capabilities.ts` | The four capabilities and the Creative Partnerships roles |
| `src/content/media.ts` | Showreel, founder portraits and the manifesto image |
| `src/lib/inquiry.ts` | Booking form options: the two pathways (Start a project, Book a session), project types grouped by category, session length, locations, group size, separate project and session budget ranges, deliverables |

### Projects and case studies

Each project has a `relationship` so the site never implies the wrong thing about who hired whom:

- **Staff role**: work done as part of an organization's team (Suns, GCU).
- **Event coverage**: filming at an event.
- **Independent client**: commissioned directly by AmbrinaCaptures.
- **Original production**: your own film or project.

Only use **Independent client** when the organization hired AmbrinaCaptures directly.

A case study page is built from `caseStudy` in `projects.ts`:

- `status: "draft"` keeps the notes for later: the page is not shown at all (it answers 404).
- Change it to `status: "published"` once the overview, challenge, approach and media are filled in.
  It then appears on the Work page, the home page, and the sitemap.
- `results` only show when `verified: true`. Only mark a result verified if you can point to a source
  (analytics, a client email, a public post). Add the source in `source`.
- For video deliverables, add `embed: { provider: "vimeo", id: "123456789" }` (or `"youtube"`).

To hide a project entirely, set `published: false`.

## Photos and video

Nothing on the site waits for a photo: a project without a `cover` shows as text only, and draft case studies
stay hidden until their `status` is "published". Add media only where you have it.

- **Video clip**: put `name.mp4` and a `name.jpg` poster frame in `public/media/video/`, then use `clip("name", alt, width, height)`.
- **Photo**: put it in `public/media/`, then use `{ kind: "image", src: "/media/file.jpg", alt, width, height }` with its real pixel size.
  Export JPG at about 80% quality; the site resizes it.

| In place now | Where |
| --- | --- |
| Drone loop | `media.hero`, home page opening |
| Studio portrait | `media.founderPortrait`, home and About (a full-size original would look sharper) |
| Flag football loop | `media.manifestoStill`, About |
| Section 7 recap film | `media.section7Recap`, Work |
| Suns pregame, dunks, bench loops | Work; pregame is also the Suns cover |
| Section 7 loop | Section 7 cover |
| Mixtape, Wilson, family, headshot and portrait samples | `src/content/services.ts`, home "What I can capture for you" |

Before you add footage or photos from the Suns, GCU, Nike EYBL, Section 7, HoopHall West or the Pro Bowl,
confirm you have permission to show it in your portfolio. Do not add team or league logos unless you have written permission.

The social share image (the preview when the link is posted) is generated automatically from `src/app/opengraph-image.tsx`.

## Facts to confirm before launch

These are written from your résumé and our conversations. Please check each one:

- [x] About page story: your own words, lightly edited.
- [x] Phoenix Suns: videographer and editor (Mercury removed). No years shown.
- [x] GCU: 2025–2026, all 18 NCAA Division I programs.
- [x] HoopHall West: lead videographer and editor, January 2026. Pro Bowl: videographer, crowd emotion, December 2025.
- [ ] Mountain Ridge Flag Football: the +35% camp enrollment and +60% following figures are hidden until you have a source.
- [x] "Work featured on ESPN and SportsCenter": confirmed.
- [x] Elijah Knox (WNBA trainer, now a high school coach): named on the site.
- [x] Public email: ambrinaphoto@gmail.com stays.
- [ ] Section 7: lead videographer and editor (confirmed). Year: the recap shows a 2025 champions banner; the site says 2024.
- [ ] Privacy policy (`src/app/privacy/page.tsx`): it names Netlify and Resend. Update it if you use different services.

## Deploying to Netlify

Netlify's free plan allows business sites. `netlify.toml` holds the build settings.

1. Sign in at netlify.com with GitHub and choose **Add new project > Import an existing project > GitHub**.
2. Pick `AmbrinCaptures/AmbrinaCaptures`. Netlify detects Next.js; keep the build settings it suggests.
3. Choose the branch to deploy (the new site is on `main` once merged), then **Deploy**.
4. Every pull request gets its own deploy preview link, so you can review changes before they go live.

### Turn on the inquiry form

Until this is done, the form validates entries but tells visitors to email you instead. It never pretends to send.

1. Create a free account at resend.com.
2. In Resend, add and verify the domain `ambrinacaptures.com` (it gives you DNS records to add where your domain's DNS is managed).
3. Create an API key.
4. In Netlify, open **Project configuration > Environment variables** and add:
   - `RESEND_API_KEY`: the key from step 3 (mark it as secret)
   - `INQUIRY_TO_EMAIL`: where inquiries should arrive
   - `INQUIRY_FROM_EMAIL`: for example `AmbrinaCaptures <inquiries@ambrinacaptures.com>`
5. Redeploy, then send yourself a test inquiry.

Spam protection is built in: a hidden honeypot field, a minimum time to fill the form, and a per-connection rate limit.

### Point ambrinacaptures.com at the new site

The domain currently points to Pixieset.

1. In Netlify, open **Domain management > Add a domain** and add `ambrinacaptures.com` (Netlify adds `www` too).
2. Netlify shows the DNS records to set. Add them at the registrar where you bought the domain,
   or move the domain's DNS to Netlify when it offers to.
3. If you still want Pixieset for client galleries, point a subdomain such as `galleries.ambrinacaptures.com` at Pixieset
   (Pixieset's custom domain settings explain how), and link to it from the site.
4. Once DNS updates (minutes to a few hours), Netlify turns on HTTPS automatically and the new site is live.

### After launch

- Submit `https://ambrinacaptures.com/sitemap.xml` in Google Search Console.
- Update the link in your Instagram bio.
- When you change a lot of content, update the date in `src/app/sitemap.ts`.
