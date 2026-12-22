# Nexora

**Play beyond the ordinary.**

Nexora is an open-source platform concept for discovering, creating, remixing, playing, and publishing browser games. The long-term goal is an AI-assisted game studio connected to a community-driven game library.

## Current status

The first milestone establishes the public discovery experience and the Next.js application foundation. Game cards are currently showcase entries; playable game builds, accounts, AI generation, remix workflows, and publishing infrastructure are planned milestones and are not represented as live features yet.

## Stack

- Next.js App Router
- React and TypeScript
- CSS design system
- Lucide icons
- Planned: Phaser for 2D games, Three.js for 3D experiences, Monaco for code editing

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Roadmap

1. Platform shell and game discovery
2. Browser game runtime and real playable demos
3. Studio project workspace and editor
4. AI-assisted generation and iteration
5. Safe build, preview, and publishing pipeline
6. Accounts, remixing, and community features

## Project principles

- Prefer free and open-source infrastructure where practical.
- Keep game execution isolated from the platform UI.
- Never expose provider API keys in client-side code.
- Make clear which features are live, experimental, or planned.

Nexora is a work in progress.
