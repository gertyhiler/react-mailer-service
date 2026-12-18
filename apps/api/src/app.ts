import Fastify from 'fastify';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import swaggerUi from 'swagger-ui-dist';
import { z } from 'zod';
import {
  catalog as defaultCatalog,
  renderTemplate,
  InvalidTemplateDataError,
} from '@email-kit/emails';
import type { CatalogEntry } from '@email-kit/emails';
import { generateOpenApi, routeFor } from './openapi.js';
export function createApp(
  catalog: ReadonlyMap<string, CatalogEntry> = defaultCatalog,
) {
  const document = generateOpenApi(catalog);
  const app = Fastify({ bodyLimit: 262144, logger: false });
  app.get('/health', () => ({ status: 'ok' }));
  app.get('/openapi.json', () => document);
  app.get('/docs', (_, reply) =>
    reply
      .type('text/html')
      .send(
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Email API</title><link rel="stylesheet" href="/docs/swagger-ui.css"></head><body><div id="swagger-ui"></div><script src="/docs/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({url:"/openapi.json",dom_id:"#swagger-ui"})</script></body></html>',
      ),
  );
  for (const file of ['swagger-ui.css', 'swagger-ui-bundle.js']) {
    app.get(`/docs/${file}`, async (_, reply) =>
      reply
        .type(
          file.endsWith('.css')
            ? 'text/css; charset=utf-8'
            : 'application/javascript; charset=utf-8',
        )
        .send(await readFile(join(swaggerUi.getAbsoluteFSPath(), file))),
    );
  }
  const query = z.strictObject({
    format: z.enum(['html', 'text']).default('html'),
  });
  for (const id of catalog.keys()) {
    app.post(routeFor(id), async (request, reply) => {
      const parsedQuery = query.safeParse(request.query);
      if (!parsedQuery.success)
        return reply.code(400).send({
          error: {
            code: 'INVALID_FORMAT',
            message: 'Use format=html or format=text',
          },
        });
      const result = await renderTemplate(catalog, id, request.body);
      return reply
        .type(
          parsedQuery.data.format === 'html'
            ? 'text/html; charset=utf-8'
            : 'text/plain; charset=utf-8',
        )
        .send(result[parsedQuery.data.format]);
    });
  }
  app.setNotFoundHandler((_, reply) =>
    reply
      .code(404)
      .send({ error: { code: 'NOT_FOUND', message: 'Route not found' } }),
  );
  app.setErrorHandler((error: Error & { statusCode?: number }, _, reply) => {
    if (error instanceof InvalidTemplateDataError)
      return reply.code(400).send({
        error: {
          code: 'INVALID_TEMPLATE_DATA',
          message: error.message,
          issues: error.issues,
        },
      });
    const status =
      error.statusCode && error.statusCode >= 400 && error.statusCode < 500
        ? error.statusCode
        : 500;
    return reply.code(status).send({
      error: {
        code: status === 500 ? 'RENDER_FAILED' : 'INVALID_REQUEST',
        message: status === 500 ? 'Email rendering failed' : 'Invalid request',
      },
    });
  });
  return app;
}
