# AffByAI — AI Affiliate Site Builder

Build fully-structured affiliate SEO websites from a single keyword input, powered by AI.

## Features

- 🔍 **AI Keyword Research** — 100+ long-tail keywords, topic clusters, buyer intent & FAQ sets
- 🏗️ **Site Architecture** — Pillar pages, supporting articles, and blog hierarchy generated automatically
- ✍️ **AI Content Writing** — Full articles with H1/H2 headings, comparison tables, and FAQ sections
- 🔗 **Affiliate CTAs** — Pre-built call-to-action blocks for Amazon, ClickBank, CJ Affiliate, Impact, ShareASale
- 📧 **Email Capture** — Opt-in blocks wired to Mailchimp, ConvertKit, SendGrid, or Beehiiv
- 📊 **Technical SEO** — XML sitemap, robots.txt, meta tags, JSON-LD schema, Open Graph tags
- 🚀 **One-Click Deploy** — Deploy to Vercel with a single click

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in your keys:

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI API key for AI generation (optional — mock data used without it) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (optional) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (optional) |

> **Note:** The app works fully without any API keys using built-in mock data — great for demos.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/digiroiio-lgtm/affbyai)

1. Click **Deploy with Vercel** above (or import the repo at [vercel.com/new](https://vercel.com/new))
2. Add your environment variables in the Vercel dashboard (all optional for demo mode)
3. Click **Deploy** — your site will be live in under a minute

### Environment variables on Vercel

In your Vercel project settings → Environment Variables, add:

- `OPENAI_API_KEY` (optional)
- `NEXT_PUBLIC_SUPABASE_URL` (optional)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (optional)

## Pricing

| Plan | Price | Sites |
|---|---|---|
| Starter | $29/month | 3 sites |
| Pro | $79/month | 20 sites |
| Agency | $199/month | Unlimited |

## Tech Stack

- [Next.js 16](https://nextjs.org) — App Router
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [OpenAI API](https://platform.openai.com)
- [Supabase](https://supabase.com) (optional)
