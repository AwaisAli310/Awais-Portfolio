# Muhammad Awais — Portfolio

A premium, animated portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4,
and Framer Motion. Content is sourced from the resume you provided; every editable string lives
in one file so you don't have to touch component code to update it.

## Run it locally

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the page hot-reloads as you edit.

To build and run the production version (what actually ships):

```bash
npm run build
npm start
```

## Where to edit things

- **All text content** (name, summary, skills, experience, projects, services, contact info):
  `src/lib/data.ts`. Change values here and every section updates automatically.
- **Résumé PDF**: replace `public/Muhammad_Awais_Resume.pdf` with your latest export — the
  filename is already wired to the "Resume" button in the nav.
- **Colors / fonts**: `src/app/globals.css`, inside the `:root` block at the top.
- **Sections**: each is its own file in `src/components/` (`Hero.tsx`, `About.tsx`,
  `Skills.tsx`, `Experience.tsx`, `Projects.tsx`, `Services.tsx`, `Testimonials.tsx`,
  `Contact.tsx`). Reorder or remove sections in `src/app/page.tsx`.

## Things marked as placeholders — replace before publishing

- **Project GitHub / live-demo links** — your resume text didn't include the actual repo/demo
  URLs for most projects, so the `github`/`demo` fields in `src/lib/data.ts` are set to `"#"`.
  Search for `github: "#"` and `demo: "#"` and fill in the real links.
- **Testimonials section** — three placeholder quotes, clearly labeled in the UI. Replace with
  real feedback once you have it, or delete the `<Testimonials />` line in `page.tsx` to drop
  the section entirely.
- **GitHub username discrepancy** — your brief listed `github.com/AwaisAli310`, but the resume
  text says `github.com/AwaisAli3101` under "View all projects." The site currently uses
  `AwaisAli310` (from your brief) everywhere. Double-check which one is correct and update
  `profile.github` in `src/lib/data.ts` if needed.

## Contact form email setup

The Contact page form posts to `src/app/api/contact/route.ts`, which sends the message to
**usernameawais310@gmail.com** via SMTP using [nodemailer](https://nodemailer.com). It will not
work until you set these environment variables (locally in `.env.local`, and in your host's
dashboard for production):

| Variable | Required | Description |
|---|---|---|
| `SMTP_HOST` | Yes | SMTP server host, e.g. `smtp.gmail.com` |
| `SMTP_PORT` | Yes | SMTP port — `587` (STARTTLS) or `465` (SSL) |
| `SMTP_SECURE` | No | Set to `true` if using port 465 |
| `SMTP_USER` | Yes | The mailbox that sends the email (can be the same Gmail address) |
| `SMTP_PASS` | Yes | An app password (see below) — **never your real Gmail password** |
| `CONTACT_TO_EMAIL` | No | Where messages are delivered. Defaults to `usernameawais310@gmail.com` |

A `.env.example` file is included as a template — copy it to `.env.local` and fill in real
values. `.env.local` is already gitignored by the Next.js default `.gitignore`, so your
credentials won't be committed.

### Using Gmail (recommended, free)

Google blocks regular password login for SMTP. You need an **App Password**:

1. Turn on 2-Step Verification on the Google account: https://myaccount.google.com/security
2. Go to https://myaccount.google.com/apppasswords, create an app password (name it e.g.
   "Portfolio Contact Form"), and copy the 16-character code it gives you.
3. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=<your gmail address>`,
   `SMTP_PASS=<the app password>`.

### What the form does

- Client-side validation (name, email format, message length) with inline error messages.
- Loading state with a disabled, spinner button while sending.
- Success state with a confirmation message; error state with a retry-friendly message.
- A hidden honeypot field (`company`) — real visitors never see or fill it; if it's filled,
  the request is silently accepted without sending an email, which discourages basic bots
  without needing a CAPTCHA.
- Server-side validation always re-checks the fields — never trust the client alone.

## Deploying

The easiest path is Vercel (same company that makes Next.js):

1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo.
3. Add the `SMTP_*` / `CONTACT_TO_EMAIL` environment variables from the section above under
   Project → Settings → Environment Variables.
4. Leave the rest on default settings — Vercel auto-detects Next.js. Deploy.

The `/api/contact` route runs on the Node.js runtime (not Edge), which nodemailer requires —
this is already set in the route file, no extra config needed.

Netlify and Cloudflare Pages also work with their standard Next.js build presets — just set the
same environment variables in their dashboards.


## Stack

- Next.js 16 (App Router, Turbopack build)
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations, scroll reveals)
- lucide-react (icons)
- Self-hosted fonts via `@fontsource` (Space Grotesk, Inter, JetBrains Mono) — no external font
  requests at build or runtime, so nothing breaks if Google Fonts is unreachable

## Notes on testing

This environment has no network access and no installed `node_modules`, so `npm install`,
`next build`, and `next dev` could not be run here. What *was* checked: a standalone `tsc` pass
over every file to catch structural/syntax issues (filtering out the expected "cannot find
module" noise from missing dependencies), plus a manual read-through of every changed file.
Please run `npm install && npm run build` yourself before deploying — that's the real
end-to-end check this environment can't perform, and it's especially important now that the
contact form depends on the `SMTP_*` environment variables described above.

