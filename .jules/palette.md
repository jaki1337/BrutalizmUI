## 2025-05-15 - [SkipToContent accessibility pattern]
**Learning:** For keyboard-accessible neobrutalism layouts, a "Skip to Content" link is a high-impact micro-UX win. To maintain visual consistency, it should use the same `bg-main`, `border-2`, and `shadow-shadow` styles as other interactive elements when focused.
**Action:** Always ensure the primary content area is wrapped in an element with `id="main-content"`, `tabIndex={-1}`, and `outline-hidden` to support reliable skip-link targeting.
