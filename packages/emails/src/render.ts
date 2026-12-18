import { render, toPlainText } from 'react-email';
import { z } from 'zod';
import type { CatalogEntry } from './model/template.js';
export class UnknownTemplateError extends Error {
  constructor(id: string) {
    super(`Unknown template: ${id}`);
    this.name = 'UnknownTemplateError';
  }
}
export class InvalidTemplateDataError extends Error {
  constructor(
    public readonly issues: readonly { path: string; message: string }[],
  ) {
    super('Invalid template data');
    this.name = 'InvalidTemplateDataError';
  }
}
export async function renderTemplate(
  catalog: ReadonlyMap<string, CatalogEntry>,
  id: string,
  input: unknown,
): Promise<{ html: string; text: string }> {
  const entry = catalog.get(id);
  if (!entry) throw new UnknownTemplateError(id);
  let element;
  try {
    element = entry.create(input);
  } catch (error) {
    if (error instanceof z.ZodError)
      throw new InvalidTemplateDataError(
        error.issues.map((issue) => ({
          path: issue.path.map(String).join('.'),
          message: issue.message,
        })),
      );
    throw error;
  }
  const html = await render(element);
  return { html, text: toPlainText(html) };
}
