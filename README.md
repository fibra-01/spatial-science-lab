# Spatial Science Lab

An interactive science learning site for exploring molecular structures, chemical reactions, cell biology, DNA translation, and projectile motion.

## Features

- Interactive 3D molecule (water, carbon dioxide, ammonia, and methane) and cell viewers, with atom-distance and bond-angle measurements and JSON export.
- Reaction models for water synthesis, methane combustion, neutralisation, and ammonia synthesis, including limiting-reactant and theoretical-yield estimates.
- DNA coding-strand translation with GC-content analysis.
- Projectile-motion simulations for Earth, Mars, and the Moon.
- Student dashboard with lesson progress, quiz history, mastery insights, resume links and a private JSON progress backup.
- Optional AI science tutor. Tutor requests are sent through a server route; the OpenAI API key is never exposed to the browser.

## Run locally

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configure the AI tutor

The tutor requires an OpenAI API key configured in the server environment. For local development, create `.env.local` in the project root:

```dotenv
OPENAI_API_KEY=your-server-side-api-key
```

Restart the development server after adding the variable. In production, set `OPENAI_API_KEY` in the deployment platform's server-side environment configuration. Never put the key in client-side code, commit it, or share it in public repositories. The rest of the science labs work without this key.

## Quality checks

```bash
npm run typecheck
npm test
npm run build
npm run lint
```

## Deployment

Deploy as a Next.js application on a platform that supports server-side route handlers. Configure `OPENAI_API_KEY` in that platform to enable the tutor.
