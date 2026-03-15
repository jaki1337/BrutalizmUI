## 2025-03-24 - Neobrutalist 'Skip to content' pattern

**Learning:** Standard 'skip to content' links can feel out of place in a neobrutalist design system if they don't share the same bold tokens. Using `sr-only focus:not-sr-only` with specific neobrutalist tokens (`bg-main`, `shadow-shadow`, `border-2`) ensures the accessibility feature feels like a first-class citizen of the UI.

**Action:** Always implement 'skip to content' links using the repository's established neobrutalist design tokens and ensure the target `main-content` container has `tabIndex={-1}` and `outline-hidden` to prevent redundant focus rings in Tailwind 4.
