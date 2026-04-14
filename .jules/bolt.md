## 2025-05-14 - Next.js Image Component Optimization
**Learning:** Replacing standard <img> tags with Next.js <Image /> component provides significant performance benefits including automatic resizing, lazy loading, and optimization. Using static imports with <Image /> allows Next.js to automatically determine dimensions, while remote URLs require configuration in next.config.mjs.
**Action:** Always prefer <Image /> over <img> in Next.js projects and ensure remote domains are whitelisted.
