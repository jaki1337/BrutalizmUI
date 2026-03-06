## 2025-05-15 - [Skip to content implementation]
**Learning:** Implement neobrutalist 'Skip to content' links using Tailwind classes `sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100]` and neobrutalist tokens (`focus:bg-main`, `focus:shadow-shadow`, `focus:border-2`) to ensure visibility over fixed navigation bars.
**Action:** Always ensure the primary content area of every page is wrapped in an element with `id="main-content"`, `tabIndex={-1}`, and `outline-none` to support semantic structure and reliable 'Skip to content' focus management.
