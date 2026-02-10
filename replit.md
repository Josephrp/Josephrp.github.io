# replit.md

## Overview

This is a personal portfolio/landing page for Joseph Pollack (aka "Tonic"), an AI/ML engineer and open-source builder. The site showcases his work across HuggingFace Spaces, GitHub projects, professional experience, expertise areas, and publications. It's a single-page application with smooth scroll-based animations, dark/light theme support, and a modern design using shadcn/ui components.

The application follows a full-stack architecture but currently functions primarily as a static portfolio site — the backend is minimal with placeholder user CRUD operations and no active API routes beyond serving the frontend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend

- **Framework**: React 18 with TypeScript
- **Bundler**: Vite with HMR in development
- **Routing**: Wouter (lightweight client-side router) — currently only two routes: Landing (`/`) and NotFound
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode), custom color system using HSL variables
- **Animations**: Framer Motion for scroll-triggered animations throughout the landing page
- **State Management**: TanStack React Query for server state (configured but minimally used since the site is mostly static)
- **Data**: All portfolio content (profile, stats, demos, projects, experience, publications) lives in `client/src/lib/data.ts` as static exports — no API calls needed for content
- **Fonts**: Space Grotesk, Inter, JetBrains Mono loaded via Google Fonts
- **Icons**: Lucide React + react-icons (for brand icons like GitHub, HuggingFace, Discord, etc.)

### Backend

- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, compiled with tsx for development and esbuild for production
- **Server**: HTTP server created from Express app, serves Vite in dev mode and static files in production
- **Storage**: In-memory storage (`MemStorage` class) implementing an `IStorage` interface with basic user CRUD — designed to be swapped out for a database-backed implementation
- **API**: Routes registered under `/api` prefix, currently no active endpoints defined
- **Logging**: Custom request logger that tracks API response times

### Database

- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in `shared/schema.ts` — currently only has a `users` table with `id`, `username`, and `password` fields
- **Migrations**: Drizzle Kit configured to output to `./migrations` directory
- **Schema Push**: Available via `npm run db:push` (drizzle-kit push)
- **Validation**: Zod schemas generated from Drizzle schemas using drizzle-zod
- **Note**: The database is configured but the app currently uses in-memory storage. PostgreSQL connection requires `DATABASE_URL` environment variable.

### Build System

- **Development**: `tsx server/index.ts` runs the server which sets up Vite dev server with HMR
- **Production Build**: Custom build script (`script/build.ts`) that runs Vite build for the client and esbuild for the server, outputting to `dist/`
- **Server Bundle**: esbuild bundles select dependencies (listed in an allowlist) to reduce cold start times, while externalizing others

### Project Structure

```
client/                  # Frontend React application
  src/
    components/
      sections/          # Page sections (hero, stats, demos, projects, etc.)
      ui/                # shadcn/ui component library
    hooks/               # Custom React hooks
    lib/                 # Utilities, data, query client
    pages/               # Page components (landing, not-found)
server/                  # Express backend
  index.ts               # Server entry point
  routes.ts              # API route registration
  storage.ts             # Storage interface and in-memory implementation
  static.ts              # Static file serving for production
  vite.ts                # Vite dev server setup
shared/                  # Shared code between client and server
  schema.ts              # Drizzle database schema and Zod types
attached_assets/         # Reference assets (branding JSON, profile content)
```

### Path Aliases

- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

- **PostgreSQL**: Required for database operations (via `DATABASE_URL` environment variable). Currently the app uses in-memory storage as a fallback, but Drizzle is configured for PostgreSQL.
- **HuggingFace**: External links to AI demo spaces (no API integration, just URL references)
- **GitHub**: External links to repositories and organizations
- **Google Fonts**: CDN-loaded fonts (Space Grotesk, Inter, JetBrains Mono)
- **Replit Plugins**: Development-only plugins for error overlay, cartographer, and dev banner (conditionally loaded when `REPL_ID` is set)
- **connect-pg-simple**: Available for PostgreSQL-backed session storage (imported but not actively configured in visible code)