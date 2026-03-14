## 2025-05-14 - Skip to content implementation
**Learning:** Neobrutalist 'Skip to content' links require specific focus styles (`sr-only focus:not-sr-only`) and positioning to ensure visibility over fixed navigation bars without breaking the layout when not focused. Correct focus management also requires an `id="main-content"` with `tabIndex={-1}` on the target element.
**Action:** Use the established pattern of placing `SkipToContent` as the first child of `<body>` and ensuring standard layout components like `PageWrapper` include the target ID.
