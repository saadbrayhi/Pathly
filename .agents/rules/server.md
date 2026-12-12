# APIs, data and integrations

- Validate untrusted inputs at the server boundary. Enforce authorization on privileged operations and return only fields needed by the caller. Follow HTTP semantics and Pathly’s response envelope.
- Keep business logic in services and Prisma access in repositories. Use the shared server client. Never hand-edit generated Prisma files or run seeds against shared data.
- Keep keys, personal information and raw AI prompts out of client bundles, diagnostics and test fixtures. Treat model output as untrusted. Use synthetic data and mock external calls in tests.
