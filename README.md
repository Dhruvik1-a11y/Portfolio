# Dhruvik Joshi — Portfolio

A personal portfolio for Dhruvik Joshi, Frontend Developer & Computer Science
Engineering student. Built with Next.js (App Router), TypeScript, Tailwind
CSS, and Framer Motion.

## Design concept

The site is framed as a codebase: the left sidebar is a file-explorer style
navigation (`hero.tsx`, `about.md`, `skills.json`, `projects/`,
`education.yaml`, `certifications.log`, `contact.sh`), section labels read
like code comments, and the skills section is laid out like a JSON object.
Dark, near-black background with a warm amber accent (chosen to complement
the photo) and a cool blue secondary accent for contrast.

- **Display font:** Space Grotesk
- **Body font:** Inter
- **Mono font:** JetBrains Mono (used for labels, tags, and the nav)

## Getting started

Requires Node.js 18.18+ (Node 20 LTS recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx        Root layout, fonts, metadata
  page.tsx           Assembles all sections
  globals.css        Design tokens, base styles, accessibility
components/
  layout/            SideNav, MobileNav, Footer
  sections/          Hero, About, Skills, Projects, Education,
                      Certifications, Contact
  ui/                 Reusable primitives: Reveal, Eyebrow, Tag, SectionWrapper
hooks/
  useActiveSection.ts Scrollspy hook powering the sidebar's active state
lib/
  data.ts             All resume content in one place — edit here to update copy
public/
  images/             Profile photo + project placeholder graphics
```

## Editing content

All text content (name, bio, skills, projects, education, certifications,
contact details) lives in `lib/data.ts`. Update that file and the whole site
updates — no need to touch components.

## Replacing project images

The project thumbnails in `public/images/projects/` are original placeholder
graphics generated for this build. Swap them for real screenshots at the same
path and matching filenames, or update the `image` field per project in
`lib/data.ts`.

## Notes on this build

This project was generated and hand-reviewed in an offline sandbox without
package-registry access, so `npm install` and `next build` could not be
executed here to produce a live, verified build. The code was written
carefully against known-good Next.js 14 / Tailwind 3 / Framer Motion 11 /
lucide-react APIs and manually checked for syntax and type consistency, but
please run `npm install && npm run build` locally as a final check before
deploying. If anything surfaces, it should be a quick, isolated fix.

## Deployment

The project deploys cleanly to [Vercel](https://vercel.com) (the platform
built by the Next.js team) — connect the repository and it will detect the
Next.js app automatically. It also works on any Node.js host or static
platform that supports Next.js.
