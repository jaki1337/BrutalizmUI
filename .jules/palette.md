## 2025-05-15 - Enhancing Icon-Only Elements in Navbar
**Learning:** Icon-only interactive elements in the Navbar (Search, Social links, Theme Toggle) lacked `aria-label` attributes and tooltips, which created accessibility barriers for screen reader users and ambiguity for sighted users, especially when text labels are hidden on smaller screens.
**Action:** Always wrap icon-only buttons or links in `Tooltip` components and provide descriptive `aria-label` attributes to ensure they are perceivable and understandable across all devices and assistive technologies.
