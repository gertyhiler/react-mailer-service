# Local implementation report

Date: 2026-09-29. Branch: feat/developer-email-monorepo.
Based on public main d028a4c55f4906bf619f44e8b5474edf3ed075a7.
The owner explicitly authorized implementation. No commit, push, release or
external deployment was performed. Reference internal checkouts were not edited.

## Delivered

- pnpm workspace with a server-independent ESM email library, declarations and
  focused template exports; neutral examples replace the old example content.
- Stable service/category/template catalog, Zod raw input contracts and defaults,
  React Email HTML/plain-text renderer, UI/components/layout/config ownership.
- Fastify adapter with catalog-generated POST endpoints, OpenAPI 3.1 from Zod
  input JSON Schema and locally served Swagger UI. No handwritten schema walker.
- Colocated visual registrations with an injected catalog/renderer harness,
  default examples plus named scenarios, and exact discovery coverage checks.
- React Email preview, explicitly pinned preview UI, thin source wrappers and
  native hot reload; no custom editor or extra watcher process.
- Unix Makefile contract, Git/symlink-safe clean, GitHub verification workflow,
  English responsibility docs and scoped authoring/testing agent skills.
- Isolated JavaScript tarball consumer; no npm publication or Go/Python clients.

## Verified locally

- make verify: formatting, ESLint, TypeScript and 12 autonomous tests passed.
- make build: library ESM/declarations and Fastify executable output passed.
- make test-package: packed tarball installed outside the workspace; root and
  per-template ESM imports, actual rendering and declaration consumption passed.
- make preview-build: standard preview production build generated all three
  template routes successfully, including after switching wrappers to source.
- make dev: browser showed the order example. A temporary fixture edit appeared
  automatically without browser reload; the original fixture was then restored
  and verified in the browser. Port 5425 avoids the user's SSH tunnel on 3000.
- make dev-api: Swagger loaded all three operations; Try it out returned HTTP 200
  and rendered HTML. Explicit UTF-8 metadata/asset types fixed Swagger parsing.
- make visual-update: six initial PNGs generated in the pinned Linux/amd64 image.
  All six were visually inspected: default/long name, one/multiple order items,
  with/without contact. Initial owner acceptance remains a separate gate.
- make visual: final comparison passed all six scenarios without updating baselines.
- Missing-baseline negative check: an isolated empty baseline mount caused the
  normal comparison to fail without creating an expected image.
- make doctor and deployment-validate passed. The latter checks YAML syntax and
  formatting, not a remote GitHub Actions execution.
- Skill YAML frontmatter parsed successfully. The system Python validator could
  not run because PyYAML is absent; equivalent name/description checks used the
  already installed JavaScript YAML parser without adding dependencies.

## Environment and implementation findings

Node 24.19.0 and pnpm 10.26.2 locally; canonical container Node 24.20.0,
Playwright 1.63.0 Linux/amd64. React/React DOM 19.3.0, React Email/UI 6.11.0,
Zod 4.6.5, Fastify 5.12.5, TypeScript 5.9.3 and Vitest 5.0.2.
Exact dependencies are in pnpm-lock.yaml; the browser image is pinned by digest.

React Email 6 includes the components/render API directly; the deprecated
@react-email/components package is not used. The separate preview UI must be an
explicit dependency to avoid an interactive installation prompt on clean builds.
Its dependency watcher follows local source paths, not workspace package exports.
Preview wrappers therefore use relative source imports intentionally; published
entrypoints are checked independently by the tarball consumer.

Playwright snapshotPathTemplate requires both {arg} and {ext}. The first baseline
attempt failed on missing filename extensions; the fixed configuration generated
all six images. Screenshot assertions remain comparison-only by default.

Stop preview before preview-build/clean because the React Email CLI replaces its
generated .react-email directory. API-only development uses compiled library
output: rebuild or restart dev-api after template edits.

## Remaining gates and limits

GitHub CI has not run for this local branch. Source publication, a PR and npm
release have not occurred. Browser screenshots are regression evidence,
not certification across Outlook/Gmail or a sending-provider integration.
Arbitrary Zod refinements remain runtime constraints and must be described/tested;
OpenAPI cannot express every refinement. The sample API is localhost-only by
default; deployment access control belongs to its consumer.
