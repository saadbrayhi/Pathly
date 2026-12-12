---
name: pathly-api
description: Implement or review Pathly HTTP endpoints, Zod validation, service logic and PostgreSQL queries.
---

1. Trace a caller in `src/services` through `src/app/api`, validation, service and repository. Compare with `src/app/api/countries/route.ts` and the matching client types.
2. Sketch the HTTP method, status, response shape and failure cases per [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110). Map query or body validation into withApiHandler and verify error handling at the consumer.
3. Inspect field selection, pagination, transactions and query count. For database changes choose the matching Prisma skill and check migration history against the actual local schema.
4. Exercise a valid request, an empty result, a malformed filter and a missing record. For writes use disposable fixtures and verify permission failures leave data unchanged. Compare actual JSON and statuses to the contract.
