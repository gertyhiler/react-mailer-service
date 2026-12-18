# Developer email monorepo template

Status: approved and implemented locally. See implementation.md for validation
evidence and remaining delivery gates. See decisions-proposed.md
for the decision record (filename retained for existing links).

## Purpose

A cloneable starting point for authoring, organizing, previewing and testing
transactional emails with React Email. The library can be packaged for JavaScript
applications. A separate Fastify example makes the same catalog usable over HTTP.

## Proposed ownership

```text
packages/emails/src/
  ui/          foundational email primitives
  components/  reusable composed UI
  layouts/     message shells
  config/      styles and neutral assets
  emails/      categorized JSX templates, configs and colocated visual tests
  index.ts     explicit public library API
packages/testing/  development-only visual harness
apps/preview/      developer preview entrypoint
apps/api/          Fastify routes, transport errors and OpenAPI exposure
examples/          optional package/HTTP consumers, added when useful
.agents/           project instructions, skills and evidence conventions
docs/              contracts, responsibility guides and runbook
```

Testing consumes the supplied library catalog and render function. The production
email package never imports the test harness or Fastify. Preview and API depend
on the same catalog. Preview uses thin relative source imports for native React Email hot reload.

## Template contract

Each template has stable service/category/template identifiers, title and
description, a Zod input schema, React component, representative example and
optional named scenarios. Display labels and filenames do not define API IDs.
Derive TypeScript input/output types from the schema; validate before rendering.
Specify raw input versus parsed/defaulted data explicitly when schemas transform.
Catalog construction rejects duplicate IDs and malformed route identifiers.

## Render contract

Render a registered template with validated data without HTTP or infrastructure.
Return both HTML and plain text, deriving text from rendered HTML through
React Email utilities. Unknown IDs and invalid input produce explicit domain
errors. Server adapter maps these into a stable HTTP error contract.
No sending, authentication provider, persistence or analytics inside the library.

## Fastify and OpenAPI

Register one POST route per catalog entry from stable IDs. Proposed route shape:
/v1/emails/{service}/{category}/{template}/render. Preserve the source service
namespace unless deliberately flattening IDs; do not lose uniqueness.
Return HTML with its correct content type. Specify validation and missing-template
errors consistently. Generate operation IDs and request schemas from the catalog.
A pure generator builds the OpenAPI document; Fastify serves JSON and optional
Swagger UI. Use a supported Zod converter, not a handwritten schema translator.
Schema dialect/version, converter and treatment of refinements/transforms are
implemented using Zod 4 input JSON Schema and OpenAPI 3.1. No blanket conversion guarantees.
Validate at runtime with the source schema even when OpenAPI is less expressive.

## Package build

Build declarations and executable output. Start with the formats actually tested;
ESM and TypeScript declarations are the initial supported format. CommonJS is
deferred until a concrete consumer requires it.
Define focused entrypoints and document React/runtime requirements. Test a packed
artifact in isolated consumers without workspace aliases or dev dependencies.
Ensure server/test/preview code and company assets are absent from the package.
Verify per-template imports against the generated export map.

## Testing

- Colocated visual registrations backed by a reusable harness.
- Catalog-driven coverage: every registered template has at least one scenario.
- Neutral examples: authentication code, order with repeated items, optional block.
- Real components and fixture data, not mock JSX.
- Fixed browser runtime, viewport, locale, fonts and deterministic assets.
- Unknown IDs, invalid payloads, defaults and conditional/loop cases have meaningful
  behavioral coverage; no string assertions substituting for visual review.
- Missing baselines fail CI. Baseline updates are explicit and reviewed visually.
- Browser screenshots prove regression behavior in that browser, not universal
  Outlook/Gmail compatibility.
- Fastify inject tests confirm routes, payload validation and response contracts.
- OpenAPI/catalog parity and packed consumer smoke tests protect public boundaries.

## Runbook and agent workflow

Unix contract: help, doctor, setup, dev, stop, fmt, check, test, verify, build, clean.
verify runs check then autonomous tests; browser setup and visual baselines are
explicit. No deployment/publication from default commands. Safe fixed-path clean.
Root AGENTS routes to ownership docs and task-appropriate skills. Keep scratch
work ignored; durable decisions and specifications remain reviewable. No mandatory
multi-agent fanout, automatic baseline acceptance or fabricated issue references.

## Delivery sequence and acceptance

1. Pin compatible dependency versions and verify the accepted contracts.
2. Build a neutral library/catalog and verify direct package consumption.
3. Port harness semantics without server/path coupling; review scenario baselines.
4. Add Fastify adapter and OpenAPI generation from the catalog.
5. Wire preview, Makefile, CI, responsibility docs and agent workflow.
6. From a clean clone: install, preview, run checks/tests, pack, consume and call API.

A fresh consumer must use the packed artifact without access to this workspace.
A caller on another language needs only HTTP and the documented JSON payload.
No live provider, paid service or corporate infrastructure is needed for acceptance.

## Accepted decisions and remaining verification

- Reuse common internal infrastructure and harness with explicit owner permission.
  Exclude corporate emails, company-specific components, links, assets and data.
- ESM and declarations; Node 24, React 19, Zod 4, Fastify 5 baseline.
- Stable service/category/template IDs and catalog-generated routes.
- Independent OpenAPI generator; Zod input schemas; explicit conversion failures.
- Existing React Email preview, with thin wrappers rather than a custom frontend.
- Default example plus named scenarios; colocated visual tests; centralized
  baselines keyed by complete identity and scenario.
- Pinned Linux/browser runtime for canonical baseline generation and CI.
- HTML and plain-text render output.

Local validation is recorded in implementation.md. Keep local checks, GitHub CI,
publication and owner acceptance of the initial visual baselines separate.

The cloneable template and isolated JS consumption fixture remain the proposed
first delivery. npm publication and Go/Python examples are optional follow-ups.
