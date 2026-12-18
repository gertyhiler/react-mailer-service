---
name: email-authoring
description: Add or change a JSX email, its typed config and scenarios in this developer template without coupling the library to HTTP or preview.
---

# Email authoring

Read packages/emails/README.md and docs/architecture.md. Search existing ui,
components and layouts before adding abstractions. A styled link or button is a
primitive; a reusable block combining controls/text is a component. Keep domain
content inside its template. Reuse neutral assets only.

Define the Zod raw input contract, component, example and meaningful named
scenarios together. Defaults are parsed before rendering; format data inside the
component. Use JSON-compatible request types so OpenAPI generation can fail
explicitly on unsupported schemas. Runtime refinements still need behavioral tests.
Do not infer stable IDs from labels/filenames. Register the template once in the
catalog, add its public entrypoint, preview wrapper and colocated visual test.
Use the shared catalog in Fastify rather than adding handwritten routes.
