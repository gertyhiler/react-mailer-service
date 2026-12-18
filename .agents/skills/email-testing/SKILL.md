---
name: email-testing
description: Verify template, catalog, API or packaging changes through the existing email test harness; preserve reviewed visual baselines.
---

# Email testing

Read docs/testing.md. Run make test for data/render/API changes. Run make visual
for markup changes, with real config examples and named scenarios. Each template
has a colocated visual registration; the coverage command checks actual Playwright
test discovery against the catalog. Do not silently skip missing registrations.

Baselines are canonical Linux/amd64 screenshots. Use make visual-update only for
intentional changes, inspect images and explain differences. CI never creates
missing baselines. Do not replace visual review with assertions on CSS classes,
DOM nesting or copied text. Content assertions are appropriate for behavioral
rules such as totals, escaping and optional blocks. Browser screenshots are not
proof of compatibility with every email client.

For export-map or build changes run make test-package, which consumes a tarball
outside the workspace. make verify does not prove that package installation or
visual checks passed. No default TDD ritual or repeated review loop is required.
