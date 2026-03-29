## 2025-05-15 - Global Tooltip Integration
**Learning:** For apps with icon-only buttons in navigation bars, providing a global `TooltipProvider` at the root (e.g., in `layout.tsx`) enables consistent, immediate micro-feedback. Using `delayDuration={0}` makes the interface feel more responsive.
**Action:** Always wrap the application in `TooltipProvider` when using components that rely on tooltips, and use responsive classes like `sm:hidden` or `xl:hidden` on `TooltipContent` to prevent redundant tooltips when text labels are visible on larger screens.
