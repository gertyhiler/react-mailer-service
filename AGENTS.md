# Developer email template

Read docs/agents/project-map.md, then the affected ownership README. Documentation
and neutral examples are English. The consumer is a developer writing JSX emails.

## Boundaries

- packages/emails owns templates, UI primitives, compositions, layouts, configs,
  Zod contracts, catalog and HTML/text rendering. Never import Fastify or testing.
- packages/testing owns the visual harness and receives catalog/render dependencies.
- apps/api owns transport, errors, generated routes and OpenAPI. Do not duplicate
  the email catalog or runtime schema parsing with a second validator.
- apps/preview is React Email with thin imports. Do not build a custom editor.
- General React Email architecture is intentional; do not impose application FSD
  layers on the library. UI primitives and compound components remain distinct.
- Stable service/category/template IDs form API routes and snapshot identity.

## Work

Use make help. make verify means static checks then autonomous tests. Build,
package consumption, preview build and visual evidence are separate checks.
See .agents/skills/email-testing for test selection and .agents/skills/email-authoring
for adding templates. Agent instructions are procedures, not publication authority.
Do not send emails, call AI providers or deploy unless requested. No automatic
commit/push, screenshot baseline acceptance or mandatory parallel-agent fanout.
Preserve unrelated work. Local scratch belongs in ignored .agents/work.

## Provenance

The owner permits general infrastructure/harness reuse. Do not copy
corporate emails, links, components, assets or payloads. Use neutral examples.
Read docs/planning/context.md when resuming migration work; record verified facts,
remaining gaps and source revisions, not assumed completion.
