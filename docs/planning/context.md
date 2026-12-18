# Developer email template

## User-approved direction

Developer-facing monorepo template around React Email. Developers author complex
emails in JSX/React, organize UI primitives, composed components, layouts, styles,
assets and template configurations, preview them and verify visual changes.
A consumer can clone the template to build company-specific packages or run an
HTTP rendering service for backends in other languages. The library must not
depend on a server framework. Replace the Express example with Fastify.
Generate route registrations and OpenAPI from the same template catalog and Zod
contracts. Keep visual regression checks and package-level exports.
Add the owner's agent workflow, responsibility READMEs and Unix Makefile runbook.

Not selected: JSON editor/runtime, end-user campaign builder, stored templates,
sending platform, analytics, database, queues or mandatory hosted services.
Python/Go HTTP examples and published npm packages are later enhancements.

## Release scope

The initial delivery is source distribution via Git. See [implementation](implementation.md) for the migration and [testing](../testing.md) for verification. Private source references and internal examples are excluded.
