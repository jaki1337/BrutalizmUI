## 2025-05-14 - Improved Accessibility for Navigational Elements and User Profiles

**Learning:** Navigational elements that appear as icons (or become icon-only on smaller viewports) require explicit `aria-label` attributes to remain accessible to screen reader users. Additionally, user-generated or static profile content should always use descriptive `alt` text (e.g., the user's name) rather than generic placeholders like "pfp".

**Action:** Always check if a button or link is icon-only across all responsive breakpoints and apply descriptive ARIA labels. Use meaningful data (like `fullName`) for image `alt` attributes instead of generic descriptions.
