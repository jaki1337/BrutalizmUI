## 2025-03-24 - Accessibility and UX Enhancements

**Learning:** Keyboard accessibility is a critical part of the user experience. A 'Skip to content' link is essential for users who navigate via keyboard to bypass repetitive navigation. Additionally, providing 'aria-label' to icon-only interactive elements ensures that screen reader users have the necessary context.

**Action:** Always include a 'Skip to content' link in the root layout and ensure that all icon-only buttons or links have descriptive 'aria-label' attributes. When implementing skip links, ensure target elements have 'tabIndex={-1}' for consistent browser focus management.
