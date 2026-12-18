# Developer email template

Build, organize, preview and test transactional emails in JSX with React Email.
Clone this monorepo to build a company email library or run its separate Fastify
API for callers in any language. Email creation is developer-owned; this is not
a campaign editor, sending service or analytics platform.

## Start

Requirements: Node 24, pnpm 10.26.2, Git and Make. Docker is optional unless running
canonical screenshots. No API keys, database or email provider are required.

```sh
make setup
make dev                 # React Email preview: localhost:5425
# In another terminal:
make dev-api             # Fastify + Swagger UI: localhost:5424/docs
```

Stop each foreground process with Ctrl-C. make dev previews the library source with React Email hot reload.
For API-only development, rebuild the library or restart make dev-api after
changing templates; the API imports the compiled package. No background process manager is installed.

## Two ways to consume

```js
import { catalog, renderTemplate } from '@email-kit/emails';
const { html, text } = await renderTemplate(
  catalog,
  'account/auth/verification-code',
  { name: 'Alex', code: '123456' },
);
// Pass html/text to your existing delivery system.
```

```sh
curl http://localhost:5424/v1/emails/account/auth/verification-code/render \
  -H 'Content-Type: application/json' \
  -d '{"name":"Alex","code":"123456"}'
# Add ?format=text for plain text. OpenAPI: /openapi.json
```

The API uses the same catalog, schemas and renderer as direct library consumption.
Routes are generated from stable service/category/template IDs. Rendering neither
sends mail nor requires a network call. All sample addresses use example.com.

## Structure

- packages/emails: UI primitives, composed components, layouts, configs, typed
  templates, catalog and rendering. ESM with declarations and per-template exports.
- packages/testing: reusable visual harness with injected catalog/render behavior.
- apps/preview: existing React Email preview with thin template wrappers.
- apps/api: Fastify transport and independent OpenAPI generation.
- examples/node-consumer: minimal packed-package consumer.
- .agents: project rules and authoring/testing skills.

## Verify

```sh
make verify              # static checks + autonomous library/API tests
make build               # package + API artifacts
make test-package        # isolated tarball installation and type smoke test
make preview-build       # standard React Email preview build
make visual              # canonical Linux/amd64 screenshots in Docker
```

Use make visual-update only for deliberate baseline changes and inspect images.
Stop preview before make preview-build: React Email replaces its generated app.
Do not run make clean while dev processes are using generated files.

Read [architecture](docs/architecture.md), [testing](docs/testing.md),
[runbook](docs/runbooks/command-contract.md) and [agent policy](AGENTS.md).

This repository is a template: replace neutral examples, package names and style
configuration for your organization. No npm publication, Go/Python SDK or hosted
service is required. Public deployment/authentication is the consumer's decision.
