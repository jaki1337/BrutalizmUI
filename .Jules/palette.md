## 2025-05-14 - Skip to content and ARIA labels in BrutalizmUI
**Learning:** The application was missing basic keyboard navigation aids (Skip to content) and semantic main content markers, despite being based on accessible Radix UI components. Social links and search buttons were icon-only on mobile without sufficient ARIA labels.
**Action:** Always verify if a `Skip to content` link exists and if icon-only buttons have descriptive `aria-label` or `sr-only` text, especially when they change layout on different screen sizes.
