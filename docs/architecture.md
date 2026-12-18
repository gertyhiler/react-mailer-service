# Architecture

This is a cloneable developer template around React Email, not an email sending
platform. Clone it to produce a company email package or run the Fastify example
for non-JavaScript callers. No database, JSON editor, queue or analytics is needed.

```mermaid
flowchart BT
  P[React Email preview] --> L[Email catalog and renderer]
  A[Fastify API] --> L
  T[Injected visual harness] --> L
  J[Packed JS consumer] --> L
  A --> O[OpenAPI generator]
  O --> L
```

The catalog has stable service/category/template keys. defineTemplate binds the
Zod input/output types to the JSX component, example and named scenarios. Inputs
are parsed exactly once before rendering; defaults reach the component. Library
errors describe invalid data and unknown templates independently of HTTP.

UI owns basic primitives; components composes them; layouts provide message
shells. Config owns styling. Templates own domain-specific content. Built files
preserve directories and use explicit .js imports, ESM exports and declarations.
Testing and preview stay outside the published package. CommonJS is not promised.

Fastify registers a literal route for each catalog entry. The pure OpenAPI 3.1
generator uses Zod input JSON Schema and documents request examples and formats.
Unsupported schema conversion fails startup. Arbitrary refinements cannot all be
represented by JSON Schema; their behavior remains enforced in the library and
must be documented/tested. Do not silently emit an unconstrained schema.

The API renders only registered JSX; callers cannot submit executable templates.
The default listener is localhost. Consumers exposing it must supply their own
access control, rate limits and deployment policy. No rendering endpoint sends mail.

## Source adaptation

The generic catalog/UI/layout pattern follows the existing public project.
Templates have colocated tests, real-fixture screenshots and per-template exports. The new
harness uses dependency injection instead of the original server import and path
scanner. Native Playwright screenshot assertions replace the old Vitest image
matcher; this keeps the author's workflow with one pinned browser test runtime.
ESM declarations replace the inconsistent dual-format export map. Neutral JSX
examples contain no corporate templates, contacts, links or assets.
