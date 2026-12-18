# Decision record — 2026-09-29

Status: decisions 1–6 and 8 accepted by the owner through response annotations.
Distribution in item 7 remains the proposed delivery scope; packed-consumer
verification is accepted. This records design approval, not a code migration.

1. Source reuse: the owner explicitly permits reuse and public distribution of
   the common library infrastructure and harness. Exclude corporate
   emails, company-specific components, links, assets, data and branding. Use
   neutral examples; assess the existing public examples before replacing them.
   This permission is specific to the common infrastructure, not all source files.
2. Packaging: ESM first, declarations and tested named/subpath exports. CJS only
   when a concrete consumer needs it. Accepted major-version baseline: Node 24, React 19,
   Zod 4, Fastify 5; choose compatible exact package versions during implementation.
   Do not promise broad version support without a consumer matrix.
3. Identity: retain service/category/template stable IDs and literal generated
   routes. Labels and filenames can change without changing IDs. Flat IDs reduce
   nesting but lose the existing namespace and require migration.
4. Preview: retain React Email's preview application, with thin example wrappers
   importing library templates. Use the CLI directory option; validate monorepo
   resolution in a minimal integration check. No bespoke admin frontend.
5. Scenarios: example is the default fixture; named scenario maps cover repeatable
   and optional content. Colocated tests call an injected catalog/render harness.
   Git-tracked baselines live centrally, keyed by full ID and scenario. Canonical
   screenshot generation/comparison runs in a pinned Linux browser image. Host
   preview remains convenient but is not the canonical baseline generator.
6. Rendering: render once to HTML, derive text using React Email's text utility.
   Library returns HTML/text. API defaults to text/html, with an explicit text
   format option documented in OpenAPI. No outbound email sending.
7. Distribution: cloneable template plus one small isolated JS packed-consumer
   fixture now. npm publication and Go/Python examples later. Fixture is an
   acceptance test, not another SDK product.
8. Contracts: Zod validates library input; generate input JSON Schema with Zod 4
   and assemble OpenAPI 3.1 paths from the catalog. Restrict public request schemas
   to JSON-representable values. Keep presentation transformations outside the
   transport contract; refinements still run in Zod. Fail on unsupported schema
   conversion rather than silently converting to any. Serve the document and
   Swagger UI in the Fastify example; avoid duplicate runtime validation with
   different coercion/default semantics.

Sources checked: https://zod.dev/json-schema,
https://fastify.dev/docs/latest/Reference/Validation-and-Serialization/,
https://react.email/docs/cli, https://react.email/docs/utilities/render.
Compatibility and runtime behavior have not yet been executed in the target repo.
