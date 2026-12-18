import { z } from 'zod';
import type { CatalogEntry } from '@email-kit/emails';
export const routeFor = (id: string) => `/v1/emails/${id}/render`;
const errorSchema = {
  type: 'object',
  required: ['error'],
  properties: {
    error: {
      type: 'object',
      required: ['code', 'message'],
      properties: {
        code: { type: 'string' },
        message: { type: 'string' },
        issues: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              path: { type: 'string' },
              message: { type: 'string' },
            },
          },
        },
      },
    },
  },
};
export function generateOpenApi(catalog: ReadonlyMap<string, CatalogEntry>) {
  const paths: Record<string, unknown> = {};
  for (const [id, template] of catalog) {
    const schema = z.toJSONSchema(template.schema, {
      io: 'input',
      target: 'draft-2020-12',
    });
    paths[routeFor(id)] = {
      post: {
        operationId: `render_${id.replaceAll('/', '_')}`,
        summary: template.name,
        description: template.description,
        parameters: [
          {
            in: 'query',
            name: 'format',
            schema: { type: 'string', enum: ['html', 'text'], default: 'html' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema,
              examples: Object.fromEntries(
                Object.entries({
                  example: template.example,
                  ...template.scenarios,
                }).map(([name, value]) => [name, { value }]),
              ),
            },
          },
        },
        responses: {
          '200': {
            description: 'Rendered email',
            content: {
              'text/html': { schema: { type: 'string' } },
              'text/plain': { schema: { type: 'string' } },
            },
          },
          ...Object.fromEntries(
            Object.entries({
              '400': 'Invalid JSON, format or template data',
              '413': 'Payload too large',
              '415': 'Unsupported content type',
              '500': 'Rendering failed',
            }).map(([status, description]) => [
              status,
              {
                description,
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/Error' },
                  },
                },
              },
            ]),
          ),
        },
      },
    };
  }
  return {
    openapi: '3.1.0',
    info: { title: 'Developer Email API', version: '1.0.0' },
    paths,
    components: { schemas: { Error: errorSchema } },
  };
}
