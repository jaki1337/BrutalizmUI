## 2025-05-14 - Skip to Content Implementation
**Learning:** In a Next.js app with varying page structures, ensure the `SkipToContent` target (`id="main-content"`) is applied consistently to the primary content container across all layouts (e.g., both the home page and shared `PageWrapper` components) to maintain functional keyboard navigation site-wide.
**Action:** Always verify that every top-level route has a semantic `<main>` tag with a unique ID that matches the skip link's destination.
