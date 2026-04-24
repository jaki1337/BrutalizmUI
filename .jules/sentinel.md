## 2025-05-15 - Critical Vulnerabilities in Next.js 15.2.0
**Vulnerability:** Next.js 15.2.0 was vulnerable to RCE (GHSA-9qr9-h5gf-34mp) and Authorization Bypass in Middleware (GHSA-f82v-jwr5-mffw).
**Learning:** Maintaining dependencies on even relatively recent versions of major frameworks like Next.js can leave applications exposed to high-severity vulnerabilities discovered shortly after release.
**Prevention:** Regularly run `pnpm audit` and prioritize upgrading to patched versions (e.g., 15.2.9 or higher for Next.js 15.2.x) to address critical security advisories.
