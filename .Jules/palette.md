## 2026-03-03 - [Skip to content implementation]
**Learning:** For apps with fixed navigation bars and complex layouts, a "Skip to content" link is essential for keyboard and screen reader accessibility. It should be the first focusable element in the DOM and styled to match the app's aesthetic (neobrutalism in this case) when visible.
**Action:** Always include a SkipToContent component as the first child of the body and ensure all primary content areas are wrapped in a `<main id="main-content">` tag for consistent navigation.
