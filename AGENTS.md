# Agent Guidelines for Media Converter

## Commands
- **Build**: `pnpm build` (Next.js with Turbopack)
- **Dev**: `pnpm dev` (Next.js dev server with Turbopack)
- **Lint**: `pnpm lint` (ESLint with Next.js rules)
- **Type Check**: `npx tsc --noEmit` (TypeScript strict mode)
- **Test**: No test framework configured yet

## Code Style
- **Language**: TypeScript with strict mode enabled
- **Framework**: Next.js 15, React 19
- **Styling**: Tailwind CSS with shadcn/ui components
- **Imports**: Use `@/` aliases for src/, organize external libs first
- **Components**: PascalCase, use class-variance-authority for variants
- **Naming**: camelCase for variables/functions, PascalCase for components/types
- **Error Handling**: Use try/catch for async operations, console.error for debugging
- **Formatting**: ESLint auto-fixes, no semicolons, single quotes for strings