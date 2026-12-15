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
| `src/content/capabilities.ts` | The four capabilities and the Creative Partnerships roles |
| `src/content/media.ts` | Showreel, founder portraits and the manifesto image |
| `src/lib/inquiry.ts` | Inquiry form options (project types, budget ranges, deliverables, how they found you) |

### Projects and case studies

Each project has a `relationship` so the site never implies the wrong thing about who hired whom:

- **Staff role**: work done as part of an organization's team (Suns, Mercury, GCU).
- **Event coverage**: filming at an event.
- **Independent client**: commissioned directly by AmbrinaCaptures.
- **Original production**: your own film or project.

Only use **Independent client** when the organization hired AmbrinaCaptures directly.

A case study page is built from `caseStudy` in `projects.ts`:

- `status: "draft"` means the page exists at `/work/<slug>` so you can preview it, but it is hidden from search engines,
  not linked anywhere, and shows "Content needed" boxes where copy is missing.
- Change it to `status: "published"` once the overview, challenge, approach and media are filled in.
  It then appears on the Work page, the home page, and the sitemap.
- `results` only show when `verified: true`. Only mark a result verified if you can point to a source
  (analytics, a client email, a public post). Add the source in `source`.
- For video deliverables, add `embed: { provider: "vimeo", id: "123456789" }` (or `"youtube"`).

To hide a project entirely, set `published: false`.

## Replacing placeholders (asset checklist)

Any image or video without a `src` shows a labeled placeholder with its recommended size. To replace one:
put the file in `public/media/`, set `src: "/media/file-name.jpg"`, and set `width` and `height` to the file's real pixel size.
Export JPG at about 80% quality. The site resizes and converts images automatically.

| Asset | Where | Size | Notes |
| --- | --- | --- | --- |
| Home page photo | `media.heroPhoto` | 2560×1440 (16:9) | Your strongest wide frame. Keep the subject right of center; the headline sits on the left |
| Founder portrait | `media.founderPortrait` | 1600×2000 (4:5) | Currently your courtside photo at low resolution. Replace with an editorial portrait |
| Founder at work | `media.founderAtWork` | 1600×2000 (4:5) | Behind the camera, on the sideline, editing |
| Manifesto image | `media.manifestoStill` | 2400×1350 (16:9) | A quiet, human frame: an embrace, an empty gym, a parent in the stands |
| Project covers | each project's `cover` | 2400×1350 (16:9), or 1600×2000 (4:5) where it says portrait | Strongest single frame from the project |
| Case study openers | `caseStudy.hero` | 2560×1440 (16:9) image or video | Full-screen opening |
| Behind the scenes | `caseStudy.bts` | 1600×1200 (4:3) | Two or three per case study |
| Deliverables | `caseStudy.deliverables` | Vimeo/YouTube embeds or images | Final films and photos |

Before you add footage or photos from the Suns, Mercury, GCU, Nike EYBL, Section 7, HoopHall West or the Pro Bowl,
confirm you have permission to show it in your portfolio. Do not add team or league logos unless you have written permission.

The social share image (the preview when the link is posted) is generated automatically from `src/app/opengraph-image.tsx`.

## Facts to confirm before launch

These are written from your résumé and our conversations. Please check each one:

- [ ] **About page loss story** (`src/app/about/page.tsx`): the paragraph about losing someone close is a draft
      placeholder in your voice. Rewrite it in your own words, or remove it.
- [ ] Suns and Mercury: title ("Video content editor") and whether you want years shown.
- [ ] GCU: "18 NCAA Division I programs" and the years.
- [ ] HoopHall West and Pro Bowl: your role and the year.
- [ ] Mountain Ridge Flag Football: the +35% camp enrollment and +60% following figures are hidden until you have a source.
- [ ] "Work featured on ESPN and SportsCenter": keep only if you can point to the clips.
- [ ] WNBA trainers: keep as a general description or name them (with their OK).
- [ ] Public email: the site shows ambrinaphoto@gmail.com. Change `site.email` if you'd prefer a business address
      such as hello@ambrinacaptures.com.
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
