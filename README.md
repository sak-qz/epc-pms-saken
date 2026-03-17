# EPC Project Management Ecosystem (Next.js 15)

Production-ready Next.js 15 app with:

- Supabase **SSR auth** (magic link) via `@supabase/ssr`
- Shadcn UI + Tailwind
- Sidebar modules: **FIDIC Email**, **Gate Reviews**, **Risks**, **Interfaces**
- Dashboard: **Silver Book tabbed view** reading from Supabase table `contract_clauses`

## Local development

1. Install deps:

```bash
npm install
```

2. Set env:

- Copy `.env.example` → `.env.local`
- Fill:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. Run:

```bash
npm run dev
```

Open `http://localhost:3000`, then sign in at `/login`.

## Supabase table expectation

Dashboard queries:

- `contract_clauses` (select `*`)

It auto-detects common columns like:

- book: `book` / `fidic_book` / `contract_book`
- clause number: `clause_no` / `clause_number` / `number`
- title: `title` / `clause_title` / `heading`
- body: `body` / `text` / `clause_text` / `content`

If your columns differ, the dashboard still shows the raw row key/values.

## Vercel deployment

1. Push this folder to a Git repo (GitHub/GitLab/Bitbucket).
2. Import the repo in Vercel.
3. Set env vars in Vercel:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.

## Routes

- `/login` – email magic link sign-in
- `/auth/callback` – Supabase session exchange
- `/dashboard` – Silver Book tabbed dashboard
- `/fidic-email` – placeholder module
- `/gate-reviews` – placeholder module
- `/risks` – placeholder module
- `/interfaces` – placeholder module

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
