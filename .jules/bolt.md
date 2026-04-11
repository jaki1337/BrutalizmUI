## 2025-03-20 - Leveraging Next.js Image Optimization
**Learning:** Replacing standard `<img>` tags with Next.js `<Image />` component provides out-of-the-box performance gains through automatic resizing, lazy loading, and modern format support. It requires configuring `remotePatterns` in `next.config.mjs` for external domains.
**Action:** Always check for standard `<img>` tags in Next.js projects and replace them with `<Image />` for better performance. Ensure all external domains are whitelisted in `next.config.mjs`.
