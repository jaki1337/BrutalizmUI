## 2025-03-24 - Skip-to-content implementation in Tailwind 4
**Learning:** In Tailwind 4, simply using `sr-only` and `focus:not-sr-only` is not enough for skip-to-content links. The restricted layout properties of `sr-only` (like `overflow: hidden`, `clip: rect(0, 0, 0, 0)`) need to be explicitly overridden with `focus:fixed`, `focus:w-auto`, and `focus:h-auto` to ensure the link becomes visible when focused.
**Action:** Always supplement `focus:not-sr-only` with positioning and dimensional resets to ensure accessibility components are fully visible to keyboard users.

## 2025-03-24 - Neobrutalist Accessibility Styling
**Learning:** Focus-only accessibility components should maintain the design system's integrity by using standard elevation and border utilities.
**Action:** Use `border-2`, `shadow-shadow`, and `bg-main` for focus states of hidden accessibility elements to match the site's aesthetic when they appear.
