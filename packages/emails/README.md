# Email library

Owns rendering and email definitions. No imports from apps or testing. Add a template config/component, register it in src/catalog.ts, expose a package export, add a preview wrapper and a colocated visual test. Examples and named scenarios are validated against the same Zod contract. Build emits ESM and declarations; consume via package exports, never private source paths.
