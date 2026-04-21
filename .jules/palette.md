## 2025-05-15 - Accessibility and Micro-UX Enhancements
**Learning:** Implementing a global "Skip to content" link requires careful management of the `<main>` landmark to avoid nesting. Using `aria-label` on icon-only buttons is crucial for screen reader users in a minimalist "neobrutalist" design where visual labels are often omitted.
**Action:** Always wrap the root `children` in a `<main>` tag in the top-level layout and ensure all other page-level `<main>` tags are converted to `<div>` to maintain a single valid landmark. Ensure all decorative/icon links have descriptive ARIA labels.
