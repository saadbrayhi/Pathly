---
name: pathly-security
description: Review Pathly data handling, admin permissions and integrations using OWASP ASVS.
---

1. Identify the change and the data it handles. Draw the flow from route and validation to service, repository, third party and response. Mark where the caller's identity and permissions are established.
2. Select applicable [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) controls. Inspect server-side access decisions, input bounds, field selection, safe rendering, error handling and cache isolation.
3. For AI and email changes review request limits, timeout and retry behavior, allowlisted destinations and redaction. Exercise success and rejection with synthetic fixtures and mocked providers.
4. Record each finding with file, impact, control, proposed fix and regression check. Distinguish confirmed behavior from items needing an authorized environment.
