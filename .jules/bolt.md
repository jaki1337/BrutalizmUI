## 2025-05-22 - Next.js 15 Hydration and Re-render Verification

**Learning:** When verifying client-side re-renders in Next.js 15 using Playwright, interaction must wait for full hydration (approx 10s in this environment) to ensure `console.log` statements in components are captured during the actual interaction rather than just the initial load.

**Action:** Set a minimum 10000ms delay after `page.goto` before performing interactions meant to trigger re-renders in local development Playwright scripts.

## 2025-05-22 - Decoupling SVG Grids via Context Splitting

**Learning:** Large grids of complex SVG components (like the Stars library) are highly sensitive to re-renders. Passing shared state (like the package manager CLI command) via props causes O(N) re-renders on every state change.

**Action:** Use React Context with separate providers for value and update functions ("Context Splitting") combined with `React.memo` to ensure expensive SVG cards only render once, while only the interactive leaf nodes (buttons) update.
