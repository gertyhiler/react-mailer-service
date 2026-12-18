import { describe, it, expect } from 'vitest';
import {
  catalog,
  renderTemplate,
  createCatalog,
  defineTemplate,
  InvalidTemplateDataError,
  UnknownTemplateError,
} from '@email-kit/emails';
import { verificationCode } from '../packages/emails/src/emails/account/auth/verification-code.js';
import { z } from 'zod';

describe('Library rendering', () => {
  it('renders every real fixture to HTML and text', async () => {
    for (const [id, entry] of catalog) {
      for (const data of [entry.example, ...Object.values(entry.scenarios)]) {
        const result = await renderTemplate(catalog, id, data);
        expect(result.html).toContain('<!DOCTYPE html');
        expect(result.text.trim().length).toBeGreaterThan(30);
        expect(result.text).not.toContain('<html');
      }
    }
  });
  it('applies defaults, preserves content and escapes untrusted text', async () => {
    const result = await renderTemplate(
      catalog,
      'account/auth/verification-code',
      { name: '<script>alert(1)</script>', code: '123456' },
    );
    expect(result.text).toContain('10 minutes');
    expect(result.html).not.toContain('<script>');
    expect(result.html).toContain('&lt;script&gt;');
  });
  it('rejects invalid data, unknown fields, unsafe links and unknown IDs', async () => {
    await expect(
      renderTemplate(catalog, 'account/auth/verification-code', {
        name: 'Alex',
        code: 'x',
      }),
    ).rejects.toBeInstanceOf(InvalidTemplateDataError);
    await expect(
      renderTemplate(catalog, 'account/auth/verification-code', {
        ...verificationCode.example,
        surprise: true,
      }),
    ).rejects.toBeInstanceOf(InvalidTemplateDataError);
    const order = catalog.get('shop/orders/order-confirmation')!;
    await expect(
      renderTemplate(catalog, 'shop/orders/order-confirmation', {
        ...(order.example as object),
        orderUrl: 'javascript:alert(1)',
      }),
    ).rejects.toBeInstanceOf(InvalidTemplateDataError);
    await expect(renderTemplate(catalog, 'missing', {})).rejects.toBeInstanceOf(
      UnknownTemplateError,
    );
  });
  it('renders repeated items and computes totals', async () => {
    const order = catalog.get('shop/orders/order-confirmation')!;
    const result = await renderTemplate(
      catalog,
      'shop/orders/order-confirmation',
      order.scenarios['multiple-items'],
    );
    expect(result.text).toContain('Pencil set');
    expect(result.text).toContain('$43.00');
  });
  it('omits the optional contact when absent', async () => {
    const entry = catalog.get('support/requests/request-update')!;
    const present = await renderTemplate(
      catalog,
      'support/requests/request-update',
      entry.example,
    );
    const absent = await renderTemplate(
      catalog,
      'support/requests/request-update',
      entry.scenarios['without-manager'],
    );
    expect(present.text).toContain('jamie@example.com');
    expect(absent.text).not.toContain('YOUR CONTACT');
  });
  it('rejects duplicate or unsafe IDs, empty catalogs and invalid fixture data', () => {
    expect(() => createCatalog([verificationCode, verificationCode])).toThrow(
      'Duplicate',
    );
    expect(() =>
      createCatalog([{ ...verificationCode, id: '../escape' }]),
    ).toThrow('Invalid');
    expect(() => createCatalog([])).toThrow('empty');
    expect(() =>
      createCatalog([{ ...verificationCode, example: {} }]),
    ).toThrow();
    expect(() =>
      defineTemplate({
        ...verificationCode,
        scenarios: { example: verificationCode.example },
      }),
    ).toThrow('reserved');
  });
  it('keeps schema-derived raw input and parsed defaults coherent', () => {
    const schema = z.strictObject({ count: z.number().default(2) });
    const template = defineTemplate({
      service: 'example',
      category: 'test',
      id: 'defaults',
      name: 'Defaults',
      description: 'Contract',
      schema,
      component: () => null,
      example: {},
    });
    expect(template.create({}).props).toEqual({ count: 2 });
  });
});
