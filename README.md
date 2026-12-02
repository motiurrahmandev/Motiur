# Motiur Rahman — Portfolio

A personal portfolio for Motiur Rahman, a WordPress and frontend developer based in Bangladesh. The site presents selected projects, services, articles, and a contact form.

## Features

- Responsive homepage with an introduction, about section, selected projects, services, process, FAQs, and articles
- Project listing and individual case-study pages
- Blog listing and individual article pages
- Contact page with a project inquiry form
- Search and social metadata, sitemap, robots file, and structured data
- Smooth scrolling and animated page elements
- Profile photo used as the site favicon

## Built with

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- GSAP and Lenis for animation and smooth scrolling
- Web3Forms for contact form submissions

## Getting started

Install dependencies:

```bash
npm install
```

Create `.env.local` from `.env.example` and set the values described below. Then start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public site URL without a trailing slash. Used for canonical URLs, Open Graph metadata, structured data, and the sitemap. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key used to deliver contact form submissions. |

Both variables are documented in `.env.example`. The site URL defaults to `http://localhost:3000` when it is not set. Configure both variables in your hosting provider for production.

## Project structure

```text
app/                 App Router pages and route metadata
  about/             About page
  blogs/             Blog listing and article pages
  contact/           Contact page
  projects/          Project listing and case studies
components/          Shared page sections and UI components
data/
  blogs.ts           Blog article content
  data.ts            Project and FAQ content
lib/
  site.ts            Site identity, navigation, URLs, and contact details
  seo.ts             Reusable SEO metadata and structured data
public/              Profile photo and project images
```

Update the site name, description, contact details, and navigation in `lib/site.ts`. Project and FAQ content lives in `data/data.ts`; article content lives in `data/blogs.ts`. Add or replace image assets in `public/` and reference them from the corresponding content.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |

## Deployment

Deploy as a Next.js application. Set `NEXT_PUBLIC_SITE_URL` to the production domain and configure `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the hosting environment before building.
