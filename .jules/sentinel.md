## 2025-05-15 - Next.js Security Patching
**Vulnerability:** Critical RCE and Authorization Bypass in Next.js 15.2.0.
**Learning:** Next.js version 15.2.6, while initially thought to be the patched version, was still flagged with vulnerabilities in late 2025. Upgrading to 15.2.9 was necessary to clear critical security warnings.
**Prevention:** Always verify `pnpm audit` results after an upgrade and check for deprecation warnings during `pnpm install` to ensure the target version truly resolves the identified issues.
