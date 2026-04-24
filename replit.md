# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## EduPath Africa artifact (`artifacts/career-guide`)

Frontend-only React + Vite + Tailwind v4 + shadcn app branded as "EduPath Africa", targeted at Kenyan KCSE graduates. Directory name kept as `career-guide` for stability; product/UI name is "EduPath Africa".

Sections (rendered in `src/pages/home.tsx`, in order): Hero, Profile, DreamPath, Stats, Tools (Quiz + Coach), Careers, Compare, Courses, Recommender, Scholarships, CareerPack.

- `src/data/index.ts` — `CAREERS` (each has `roles`, `course`, and full `guide`), `UNIVERSITIES`, `SCHOLARSHIPS`, `GRADES`.
- `src/hooks/use-profile.ts` — localStorage-backed `useProfile`, `useStats`, `useCourseProgress`, `trackActivity`. Keys: `careerguide.profile.v1`, `careerguide.stats.v1`, `careerguide.progress.v1`, `careerguide.pack.v1`. Custom event `careerguide:storage` syncs hooks across components.
- `src/lib/career-pdf.ts` — `generateCareerGuidePdf` builds a multi-page PDF guide via `jspdf`.
- `src/components/sections/profile.tsx` — name / KCSE grade / interest form.
- `src/components/sections/dream-path.tsx` — personalized 5-step roadmap that uses the saved profile.
- `src/components/sections/courses.tsx` — featured micro-course matched to user's interest, plus other course tiles.
- `src/components/sections/stats.tsx` — activity dashboard tiles + Achievements badge tier row.
- `src/components/sections/quiz.tsx` + `coach.tsx` + `tools.tsx` — one-question quiz and rule-based AI coach (keyword matching), rendered side-by-side under Tools.
- `src/components/sections/career-pack.tsx` — downloads a JSON pack of all data + user state for offline use.

Typecheck: `pnpm --filter @workspace/career-guide run typecheck`.
