# Apurvaansh Sharma — portfolio

A single-page portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS 4 and Motion.

**Concept: the probe.** Everything in the work is about inspection: a tool call checked before it runs,
a host checked for being a honeypot, a network drawn so a breach stays contained. The cursor is a probe;
in the hero it sweeps a field of network nodes (violet ones are decoys) and re-measures the letters of
the name on Archivo's variable width axis.

| Token    | Value     | Use                                    |
| -------- | --------- | -------------------------------------- |
| Void     | `#0f0f12` | background                             |
| Bone     | `#e7e5de` | text                                   |
| Steel    | `#8b8b94` | secondary text                         |
| Hairline | `#26262d` | rules and borders                      |
| Lime     | `#cbff3f` | the probe, key numbers, focus          |
| Violet   | `#9c8cff` | decoys, blocked states, research       |

Type: **Archivo** (variable width, display and body), **Instrument Serif** italic (the journal voice),
**JetBrains Mono** (only in the shell and diagrams).

## Updating content

Almost everything the site says lives in one file: **`src/content/profile.ts`**.

- Contact links, intro text, status lines: `profile`
- Projects and case studies: `caseStudies` (problem, approach, role, metrics, links)
- Other GitHub repos: `archive`
- Timeline: `timeline` (grouped by year, newest first) and `recognition`
- Skills index: `skills` (each skill can point to the work it was used in through `refs`)

A few pieces of copy live next to their section: the About text and "three habits"
(`src/components/about/About.tsx`) and the section headings (`src/app/page.tsx`, `src/components/**`).

**Résumé:** replace `public/resume/Apurvaansh-Sharma-Resume.pdf` with a new PDF of the same name.

**Adding a project link** (for example once AgentShield-X goes public): add
`{ label: "Source on GitHub", href: "https://github.com/…" }` to that project's `links` array.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, also type-checks
npm run lint
```

## Security headers

`next.config.ts` sends a Content Security Policy and the usual hardening headers on every route:
`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and
`Cross-Origin-Opener-Policy` (Vercel adds HSTS). The CSP allows `'unsafe-inline'` scripts because
Next.js streams page data through inline scripts and the boot script in `layout.tsx` is inline.
The stricter nonce-based policy would force every page to render dynamically, which this static
site doesn't need. If you add a third-party script, font, image host or analytics endpoint,
add its origin to the matching CSP directive, or the browser will block it.

## Deploying (Vercel)

The project is static and needs no environment variables. The GitHub repository
(`ApurvaanshSharma/Portfolio`) is connected to the Vercel project `apurvaansh-sharma`:

- Push to `main` to deploy to production at https://apurvaansh-sharma.vercel.app.
- Push any other branch to get a preview deploy with its own URL.

To deploy straight from your machine without pushing, run `npx vercel --prod`.

Optional: set `NEXT_PUBLIC_SITE_URL` (for example `https://apurvaansh.dev`) once you add a custom domain,
so canonical URLs, the sitemap and social previews use it. Without it, Vercel's production URL is used.

### Custom domain

1. Vercel dashboard → the project → **Settings → Domains** → add your domain.
2. At your registrar, add the DNS records Vercel shows (usually an `A` record to `76.76.21.21` for the
   apex domain and a `CNAME` to `cname.vercel-dns.com` for `www`).
3. Set `NEXT_PUBLIC_SITE_URL` to the new domain in **Settings → Environment Variables** and redeploy.

## Motion and accessibility

- The site follows the visitor's reduced-motion setting. A switch in the footer (and a link in the hero
  when the system asks for less motion) lets someone opt in to full motion; the choice is remembered.
- The custom cursor only appears on mouse/trackpad devices.
- Case studies open in a native `<dialog>` (focus trapped, `Esc` closes).
- The boot sweep plays once per browser session and is pure CSS, so it never blocks content.
