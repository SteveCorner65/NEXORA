# Nexora

**Play beyond the ordinary.**

Nexora is an open-source platform for discovering, creating, remixing, playing, and publishing browser games. The long-term goal is an AI-assisted game studio connected to a community-driven game library.

## Current status

- Public discovery experience and responsive Next.js application.
- Neon Drift is the first playable browser-game demo.
- GitHub Actions checks the application build on code changes.
- A daily monitor checks the live homepage, Neon Drift route, and production build; failures create or update a GitHub issue.
- Dependabot proposes weekly dependency and GitHub Actions updates.
- Supabase email/password sign-in, session refresh, and a protected `/admin` dashboard are connected.
- Admins can create, edit, publish, unpublish, archive, and delete game catalogue records through Supabase Row Level Security.

Public creator publishing, AI generation, and remix workflows are still under development. The initial showcase cards are not all playable games.

## Stack

- Next.js App Router, React, and TypeScript
- CSS design system and Lucide icons
- Supabase (database and authentication foundation)
- Planned: Phaser for 2D games, Three.js for 3D experiences, Monaco for code editing

## Supabase deployment configuration

In the Vercel project settings, add these Environment Variables for Production, Preview, and Development:

- `NEXT_PUBLIC_SUPABASE_URL` — Project URL from Supabase Project Settings → API.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase publishable key (or legacy anon key) from the same API settings page. Never use the `service_role` key.

Redeploy after saving the variables. The variable names are also documented in `.env.example`.

Open `/login` to sign in with an account created in Supabase Authentication. An account whose `profiles.role` is `admin` can open `/admin`.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Roadmap

1. Platform shell, discovery, and playable demos
2. Supabase authentication and protected owner dashboard
3. Game catalogue management and secure publishing
4. Studio project workspace and editor
5. AI-assisted generation and iteration
6. Safe build, preview, and publishing pipeline
7. Creator profiles, remixing, and community features

## Project principles

- Prefer free and open-source infrastructure where practical.
- Keep game execution isolated from the platform UI.
- Never expose provider service-role keys or API secrets in client-side code.
- Apply database Row Level Security to all user data.
- Make clear which features are live, experimental, or planned.

Nexora is a work in progress.
