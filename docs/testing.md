# Verification

make verify runs formatting/lint/types then autonomous rendering/API tests.
make build emits the library and Fastify app. make test-package packs the library,
installs it with public dependencies in a temporary directory, runs a direct
consumer and typechecks declarations. It downloads dependencies, then removes
only its temporary fixture. make preview-build validates the standard preview app.

Each template has a colocated *.visual.test.tsx invoking runTemplateVisualTests.
The injected catalog and render function supply real examples and named scenarios.
The runner compares discovered tests against the catalog and refuses missing or
duplicate scenarios. No server process or HTTP service is needed for screenshots.

make visual builds/runs the pinned Playwright Linux/amd64 image. make visual-update
explicitly rewrites images. Review the resulting images before accepting them;
CI compares only and refuses missing images. Baselines live in tests/visual/baselines.
All examples use system fonts, deterministic values and no external assets; the
harness blocks external requests. Browser coverage does not certify Outlook/Gmail.

Useful failure checks: invalid JSON/payloads, unknown template IDs, duplicate IDs,
unsafe links, output escaping, defaults, optional contacts, repeated line items,
OpenAPI/catalog parity, payload size and independent package imports.
