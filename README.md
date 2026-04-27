# Config-Driven React Application

This repository contains a modular React application built with Vite and TypeScript, fulfilling the **React Modular UI Assessment**.

## Core Concept
The application is entirely **Config-Driven**. Instead of hardcoding layout, content, and styles inside JSX conditionals, a single configuration object (`appConfig.ts`) dictates:
- What pages exist.
- What components render on those pages.
- The content and data passed to those components.
- The global design system (colors, typography, spacing).

## Architecture Decisions & Tradeoffs

### 1. Config Object as the Source of Truth
We opted to separate all data and presentation rules into `appConfig.ts`. 
**Tradeoffs:**
- **Pros:** Highly scalable for dynamic environments (e.g., A/B testing, CMS integration). Non-developers can change the layout or content by modifying a simple JSON/JS object.
- **Cons:** It restricts the full expressive power of React JSX. Highly interactive, one-off edge cases might be harder to implement if they don't map cleanly to a generic component schema.

### 2. Context API vs. External State Management
We used React Context (`ConfigContext`) instead of Redux, Zustand, or Jotai.
**Tradeoffs:**
- **Pros:** Zero external dependencies, built into React. Sufficient for global, rarely-changing state like user preferences (Theme) and global App Configuration.
- **Cons:** Context can cause unnecessary re-renders if not optimized, though this is negligible for configuration data that changes infrequently.

### 3. Tailwind CSS with CSS Variables
We combined Tailwind CSS with dynamic CSS variables (`--color-primary`, etc.) injected at runtime.
**Tradeoffs:**
- **Pros:** We get the rapid development speed of Tailwind's utility classes while strictly adhering to the "Styling from Config" requirement. The theme can be switched instantly at runtime without reloading or changing class names.
- **Cons:** Some complexity in managing arbitrary values in Tailwind (`bg-[var(--color-primary)]`) compared to standard build-time themes.

### 4. Component Resolver Pattern
A `ComponentResolver` acts as a dynamic factory, mapping string identifiers (e.g., `HERO_SECTION`) to React components.
**Tradeoffs:**
- **Pros:** Clean separation of concerns. The `DynamicPage` component doesn't need to import every possible section component, keeping the page layout engine completely agnostic.
- **Cons:** The resolver map must be manually updated whenever a new component is added, which can be verbose in very large applications.

## Custom Hooks
1. `useConfig`: Encapsulates access to the application configuration, throwing meaningful errors if used outside its Provider.
2. `useTheme`: Encapsulates theme logic, abstracting the active theme state and providing a `toggleTheme` helper for simple dark/light mode switching.

## Running the Project
```bash
npm install
npm run dev
```
