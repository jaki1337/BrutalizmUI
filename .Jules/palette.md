## 2025-05-14 - [Accessibility Pattern: Missing ARIA labels on icon-only elements]
**Learning:** In neobrutalist designs with many icon-only buttons or links that collapse at different breakpoints, it's easy to overlook accessible names for screen readers. Using `aria-label` or `sr-only` spans ensures that these elements remain usable even when the visual text is hidden.
**Action:** Always verify that buttons and links have descriptive text or ARIA labels, especially when using responsive visibility classes like `xl:inline hidden`.
