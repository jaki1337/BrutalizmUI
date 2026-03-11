## 2025-03-11 - [Tooltips and Portals in Fixed Layouts]
**Learning:** In neobrutalist designs with fixed navigation and strict overflow rules, tooltips and popovers must be rendered through a React Portal. Without a Portal, the high-contrast borders and shadows can be clipped by the navigation bar or layout containers.
**Action:** Always wrap `TooltipContent` and `PopoverContent` in their respective `Portal` components from Radix UI to ensure they render at the root of the document.
