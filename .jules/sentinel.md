## 2026-04-25 - Reverse Tabnabbing Vulnerability
**Vulnerability:** Multiple external links using `target="_blank"` were missing `rel="noopener noreferrer"`.
**Learning:** External links that open in a new tab without security attributes can allow the destination page to gain partial access to the referring page via `window.opener`, potentially leading to phishing or other malicious redirects.
**Prevention:** Always include `rel="noopener noreferrer"` when using `target="_blank"` for external links.
