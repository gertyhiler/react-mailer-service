import { afterEach, describe, expect, it } from 'vitest';
import { createApp } from '../apps/api/src/app.js';
import { generateOpenApi, routeFor } from '../apps/api/src/openapi.js';
import { catalog, defineTemplate, createCatalog } from '@email-kit/emails';
import { z } from 'zod';
const apps: ReturnType<typeof createApp>[] = [];
const app = () => {
  const instance = createApp();
  apps.push(instance);
  return instance;
};
afterEach(async () => {
  await Promise.all(apps.splice(0).map((instance) => instance.close()));
});
describe('Fastify catalog adapter', () => {
  it('exposes one documented route for every template and renders the same fixtures', async () => {
    const api = app();
    const doc = (await api.inject('/openapi.json')).json();
    expect(Object.keys(doc.paths)).toEqual([...catalog.keys()].map(routeFor));
    for (const [id, template] of catalog) {
      const html = await api.inject({
        method: 'POST',
        url: routeFor(id),
        payload: JSON.stringify(template.example),
        headers: { 'content-type': 'application/json' },
      });
      expect(html.statusCode).toBe(200);
      expect(html.headers['content-type']).toContain('text/html');
      const text = await api.inject({
        method: 'POST',
        url: `${routeFor(id)}?format=text`,
        payload: JSON.stringify(template.example),
        headers: { 'content-type': 'application/json' },
      });
      expect(text.statusCode).toBe(200);
      expect(text.headers['content-type']).toContain('text/plain');
      expect(text.body.trim().length).toBeGreaterThan(30);
    }
  });
  it('returns stable validation, format, missing-route and malformed JSON errors', async () => {
    const api = app();
    const url = routeFor('account/auth/verification-code');
    const invalid = await api.inject({
      method: 'POST',
      url,
      payload: { name: 'Alex', code: 'bad' },
    });
    expect(invalid.statusCode).toBe(400);
    expect(invalid.json().error.code).toBe('INVALID_TEMPLATE_DATA');
    const format = await api.inject({
      method: 'POST',
      url: `${url}?format=xml`,
      payload: {},
    });
    expect(format.statusCode).toBe(400);
    expect(format.json().error.code).toBe('INVALID_FORMAT');
    expect((await api.inject('/missing')).statusCode).toBe(404);
    const malformed = await api.inject({
      method: 'POST',
      url,
      headers: { 'content-type': 'application/json' },
      payload: '{',
    });
    expect(malformed.statusCode).toBe(400);
    expect(malformed.json().error.code).toBe('INVALID_REQUEST');
  });
  it('enforces payload limits and serves Swagger assets locally', async () => {
    const api = app();
    const oversized = await api.inject({
      method: 'POST',
      url: routeFor('account/auth/verification-code'),
      payload: { name: 'x'.repeat(300000) },
    });
    expect(oversized.statusCode).toBe(413);
    for (const url of [
      '/health',
      '/docs',
      '/docs/swagger-ui.css',
      '/docs/swagger-ui-bundle.js',
    ])
      expect((await api.inject(url)).statusCode).toBe(200);
  });
  it('describes raw input defaults and fails unsupported schemas', () => {
    const doc = generateOpenApi(catalog);
    const operation = doc.paths[routeFor('account/auth/verification-code')] as {
      post: {
        requestBody: {
          content: { 'application/json': { schema: { required: string[] } } };
        };
      };
    };
    expect(
      operation.post.requestBody.content['application/json'].schema.required,
    ).not.toContain('expiresInMinutes');
    const template = defineTemplate({
      service: 'example',
      category: 'test',
      id: 'date',
      name: 'Date',
      description: 'Not JSON',
      schema: z.object({ date: z.date() }),
      component: () => null,
      example: { date: new Date(0) },
    });
    expect(() => generateOpenApi(createCatalog([template]))).toThrow();
  });
});
