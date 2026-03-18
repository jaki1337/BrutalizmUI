## 2025-05-14 - Skip to Content for Neobrutalism
**Learning:** For highly repetitive navigation layouts (Navbar + Sidebar), a 'Skip to Content' link is essential for keyboard accessibility. Using `sr-only focus:not-sr-only` combined with neobrutalism-styled buttons ensures the link is visible and consistent with the brand when focused.
**Action:** Always ensure the primary content container has a unique ID (e.g., `main-content`) and `tabIndex={-1}` to receive programmatic focus from skip links.
