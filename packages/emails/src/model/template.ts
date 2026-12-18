import { createElement } from 'react';
import type { ComponentType, ReactElement } from 'react';
import { z } from 'zod';
export type Identity = Readonly<{
  service: string;
  category: string;
  id: string;
}>;
export type Template<S extends z.ZodType<Record<string, unknown>>> =
  Identity & {
    name: string;
    description: string;
    schema: S;
    component: ComponentType<z.output<S>>;
    example: z.input<S>;
    scenarios?: Record<string, z.input<S>>;
  };
export type CatalogEntry = Identity & {
  name: string;
  description: string;
  schema: z.ZodType;
  example: unknown;
  scenarios: Readonly<Record<string, unknown>>;
  create: (input: unknown) => ReactElement;
};
export function defineTemplate<S extends z.ZodType<Record<string, unknown>>>(
  definition: Template<S>,
) {
  if (definition.scenarios && Object.hasOwn(definition.scenarios, 'example'))
    throw new Error('Scenario name "example" is reserved');
  return {
    ...definition,
    scenarios: definition.scenarios ?? {},
    create(input: unknown): ReactElement {
      return createElement<z.output<S>>(
        definition.component,
        definition.schema.parse(input) as z.output<S>,
      );
    },
  };
}
export function templateKey(template: Identity): string {
  return `${template.service}/${template.category}/${template.id}`;
}
export function createCatalog(entries: readonly CatalogEntry[]) {
  const catalog = new Map<string, CatalogEntry>();
  for (const entry of entries) {
    const segments = [
      entry.service,
      entry.category,
      entry.id,
      ...Object.keys(entry.scenarios),
    ];
    if (segments.some((segment) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segment)))
      throw new Error(
        `Invalid template identity or scenario: ${templateKey(entry)}`,
      );
    const key = templateKey(entry);
    if (catalog.has(key)) throw new Error(`Duplicate template: ${key}`);
    for (const data of [entry.example, ...Object.values(entry.scenarios)])
      entry.schema.parse(data);
    catalog.set(key, entry);
  }
  if (catalog.size === 0) throw new Error('An email catalog cannot be empty');
  return catalog as ReadonlyMap<string, CatalogEntry>;
}
