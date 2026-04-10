## 2026-04-10 - Skip to Content Visibility in Tailwind 4
**Learning:** In Tailwind 4, using `focus:not-sr-only` alone may not be enough to make a skip link visible if it was restricted by `sr-only`. It needs explicit positioning (e.g., `focus:fixed`) and dimensional resets (e.g., `focus:w-auto`) to correctly override the screen-reader-only styles.
**Action:** When implementing skip links or focus-visible components in Tailwind 4, always include explicit positioning and sizing resets in the focus state to ensure they appear as intended.
