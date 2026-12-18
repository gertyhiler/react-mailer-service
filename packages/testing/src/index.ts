import { expect, test } from '@playwright/test';
import type { CatalogEntry } from '@email-kit/emails';
type Render = (
  catalog: ReadonlyMap<string, CatalogEntry>,
  id: string,
  input: unknown,
) => Promise<{ html: string; text: string }>;
export function runTemplateVisualTests({
  catalog,
  render,
  id,
}: {
  catalog: ReadonlyMap<string, CatalogEntry>;
  render: Render;
  id: string;
}) {
  const template = catalog.get(id);
  if (!template) throw new Error(`Missing visual template: ${id}`);
  test.describe(id, () => {
    for (const [scenario, data] of Object.entries({
      example: template.example,
      ...template.scenarios,
    })) {
      test(scenario, async ({ page }) => {
        await page.route('**/*', (route) => route.abort());
        const { html } = await render(catalog, id, data);
        await page.setContent(html);
        await page.evaluate(() => document.fonts.ready);
        await expect(page).toHaveScreenshot(
          `${id.replaceAll('/', '--')}--${scenario}.png`,
          { fullPage: true, animations: 'disabled' },
        );
      });
    }
  });
}
