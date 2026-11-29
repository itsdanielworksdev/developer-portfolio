# Daniel Peter — Developer Portfolio

Personal developer portfolio showcasing my full-stack development skills, AI-assisted application development, and projects.

## Overview

This is the source code for my personal portfolio website. It introduces who I am as a Full-Stack Developer and AI Builder, highlights the technologies I work with, and presents detailed case studies of the applications I have built.

## Purpose

- Present my skills and experience to clients, recruiters and collaborators.
- Showcase real, deployed projects with live demos, source code and in-depth case studies.
- Provide a simple way to get in touch for freelance work and developer roles.

## Features and Sections

- **Home** — introduction, headline and quick calls to action.
- **About** — background and how I approach building software.
- **Skills** — frontend, backend and database, tools and development practices.
- **Projects** — project cards with screenshots, technologies, features, live demo and GitHub links.
- **Case Studies** — dedicated pages for each project (`/case-studies/marketplace`, `/case-studies/taskflow`) covering the problem, functionality, architecture decisions, contributions, validation, limitations and future improvements, with a screenshot gallery.
- **Resume** — resume section with an optional downloadable CV.
- **Hire Me** — call to action for freelance projects and developer roles.
- **Contact** — validated contact form plus direct email, WhatsApp, LinkedIn and GitHub links.
- Light and dark theme toggle, responsive mobile-first layout, accessible navigation with a skip link, scroll reveal animations, SEO metadata and a generated Open Graph image.

## Technology Stack

- [Next.js 16](https://nextjs.org/) (App Router) and [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) and Base UI components
- [Lucide](https://lucide.dev/) icons
- [Vercel Analytics](https://vercel.com/analytics) (enabled in production only)
- Next.js Server Actions for the contact form

## Featured Projects

### MarketPlace — Multi-Vendor E-commerce Platform

A multi-vendor e-commerce platform designed to support customers, sellers and administrators through organised product listings, seller storefronts and order management workflows.

- **Technologies:** Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL
- **Live demo:** https://multi-vendor-e-commerce-platform-orcin.vercel.app/
- **GitHub:** https://github.com/itsdanielworksdev/multi-vendor-e-commerce-platform

Deployed as a portfolio demo. No real payments or transactions are processed.

### TaskFlow — Team Project Management SaaS

A responsive team project management application that helps teams organise workspaces, projects, tasks, deadlines and progress.

- **Technologies:** Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Zod
- **Live demo:** https://build-taskflow-saas-one.vercel.app/
- **GitHub:** https://github.com/itsdanielworksdev/build-taskflow-saas

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or later
- [pnpm](https://pnpm.io/) (recommended; a `pnpm-lock.yaml` is included)

### Installation

```bash
git clone https://github.com/itsdanielworksdev/developer-portfolio.git
cd developer-portfolio
pnpm install
```

### Local Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page reloads automatically as you edit files.

### Production Build

```bash
pnpm build
pnpm start
```

## Environment Variables

The site runs without any environment variables. The following are optional:

| Variable | Required | Description |
| --- | --- | --- |
| `CONTACT_FORM_ENDPOINT` | No | URL of a service that accepts a JSON `POST` (for example a [Formspree](https://formspree.io/) form endpoint). When set, contact form messages are delivered there. When it is not set, the form validates input and tells the visitor that online delivery is not configured. |

To configure it locally, create a `.env.local` file in the project root:

```bash
CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-form-id
```

`.env*` files are excluded by `.gitignore`. Never commit real secret values. When deploying, add the variable in your hosting provider's environment settings instead.

`VERCEL_PROJECT_PRODUCTION_URL` is provided automatically by Vercel and is used to build absolute metadata URLs. It does not need to be set manually.

## Customisation

- Site name, title, navigation and contact details: `lib/site.ts`
- Project and case study content: `src/data/projects.ts`
- Project screenshots: `public/projects/`
- Resume download: place a PDF in `public/` and set `resume.fileUrl` in `lib/site.ts`

## Contact

- **Email:** [itsdanielworks.dev@gmail.com](mailto:itsdanielworks.dev@gmail.com)
- **WhatsApp:** [+234 703 395 7264](https://wa.me/2347033957264)
- **LinkedIn:** [Daniel Peter](https://www.linkedin.com/in/daniel-peter-0842a5395/)
- **GitHub:** [itsdanielworksdev](https://github.com/itsdanielworksdev)

---

© Daniel Peter. All rights reserved.
