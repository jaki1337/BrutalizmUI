# Sentinel Security Journal

## 2025-03-24 - CSS Injection in Dynamic Style Components
**Vulnerability:** The `ChartStyle` component used `dangerouslySetInnerHTML` to inject unsanitized user-controlled (or config-controlled) strings into a `<style>` block. This allowed for CSS injection if keys or colors contained characters like `}`, `;`, or `</style>`.
**Learning:** React's `dangerouslySetInnerHTML` does not provide any protection when used inside a `<style>` tag. Standard HTML escaping is also insufficient for CSS contexts.
**Prevention:** Always sanitize dynamic strings before injecting them into CSS templates. Remove structural CSS characters (`;`, `}`, `\`, `]`) and hazardous HTML sequences like `</style>`. Wrap attribute selectors in double quotes and escape internal quotes to prevent attribute breakout.
