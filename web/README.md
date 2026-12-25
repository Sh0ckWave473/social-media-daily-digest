# Web app setup

This guide sets up the Daily Digest web app on a new workstation. The app lives in the `web` folder of the repository.

## Prerequisites

- Git
- Node.js 20.9 or newer, with npm

Check the installed versions:

```bash
node --version
npm --version
```

## Clone and install

From the directory where you keep your projects, run:

```bash
git clone https://github.com/Sh0ckWave473/social-media-daily-digest.git
cd social-media-daily-digest/web
npm ci
```

`npm ci` installs the exact dependency tree recorded in `package-lock.json`. Do not copy or commit `node_modules` between workstations.

## Run locally

Start the development server:

```bash
npm run dev
```

Open <http://localhost:3000>.

To create and run a production build locally:

```bash
npm run build
npm start
```

## Libraries and tools

Direct dependencies are declared in `package.json` and pinned in `package-lock.json`. `npm ci` installs these along with their transitive dependencies.

### Runtime

- Next.js `16.5.3` — app framework and server-side routes
- React `19.3.1` and React DOM `19.3.1` — UI

### Development

- TypeScript `^5` and `@types/node`, `@types/react`, `@types/react-dom` — type checking
- ESLint `^10` and `eslint-config-next` `16.5.3` — linting
- Tailwind CSS `4.3.3` and `@tailwindcss/turbopack` `4.3.3` — currently installed from the initial scaffold; the prototype screen uses custom CSS and does not depend on Tailwind classes

When adding, removing, or upgrading a direct library, update `package.json` and `package-lock.json`, then update this list so a new workstation can see what the app uses. Install dependencies with `npm ci` after cloning or pulling the change.

## Setup notes

- Keep `node_modules`, `.next`, and local `.env` files out of Git; they are ignored by `.gitignore`.
- Google sign-in and live YouTube account connection are not implemented yet, so no OAuth credentials are needed to run the current sample digest.
- The product plan is in the repository root at [`../DESIGN.md`](../DESIGN.md).

## What belongs in a push

Commit the app source, documentation, configuration, `package.json`, and `package-lock.json`. The lockfile lets another workstation install the same dependency versions with `npm ci`. Keep `web/AGENTS.md` tracked too; it contains Next.js-specific instructions for contributors and coding tools.

Do not commit `node_modules`, `.next`, `out`, or other generated build output because another workstation can regenerate those files. Keep `.env` files and `.pem` files out of Git because they can contain machine-specific settings or credentials. A `.env.example` with placeholder values is safe to commit as a setup template.
