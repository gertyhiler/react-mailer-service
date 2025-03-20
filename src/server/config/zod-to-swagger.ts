import {
  OpenAPIRegistry,
  OpenApiGeneratorV3,
  extendZodWithOpenApi,
} from "@asteasolutions/zod-to-openapi";
import { z } from "zod";

// Import email template service (for dynamic API generation)
import emailTemplateService from "../services/email-template.service";

extendZodWithOpenApi(z);

const registry = new OpenAPIRegistry();

// Basic API information
const document = {
  openapi: "3.0.0",
  info: {
    title: "React Mailer Service API",
    version: "1.0.0",
    description: "API for sending reactive HTML emails",
    contact: {
      email: "support@example.com",
    },
  },
  servers: [
    {
      url: "http://localhost:5424",
      description: "Local development server",
    },
    {
      url: "https://api.example.com",
      description: "Production server",
    },
  ],
};

// Common response schemas
const errorResponseSchema = registry.register(
  "ErrorResponse",
  z.object({
    error: z.string().openapi({
      description: "Error type",
      example: "Template not found",
    }),
    message: z.string().openapi({
      description: "Error message",
      example:
        "Template automobile-transportation/passing-vehicle-invalid not found",
    }),
  })
);

const validationErrorResponseSchema = registry.register(
  "ValidationErrorResponse",
  z.object({
    errors: z
      .array(
        z.object({
          path: z.array(z.string()).openapi({
            description: "Path to the field with an error",
            example: ["companyName"],
          }),
          message: z.string().openapi({
            description: "Error message",
            example: "Required field",
          }),
        })
      )
      .openapi({
        description: "List of validation errors",
      }),
  })
);

const healthResponseSchema = registry.register(
  "HealthResponse",
  z.object({
    status: z.string().openapi({
      description: "Server status",
      example: "ok",
    }),
    timestamp: z.string().datetime().openapi({
      description: "Current server time",
      example: "2023-01-01T12:00:00Z",
    }),
  })
);

// Schemas for categories and templates
const categoryInfoSchema = registry.register(
  "CategoryInfo",
  z.object({
    id: z.string().openapi({
      description: "Category identifier",
      example: "automobile-transportation",
    }),
    displayName: z.string().openapi({
      description: "Display name of the category",
      example: "Automobile transportation",
    }),
  })
);

const categoriesResponseSchema = registry.register(
  "CategoriesResponse",
  z.object({
    categories: z.array(categoryInfoSchema).openapi({
      description: "List of email template categories",
    }),
  })
);

const templateInfoSchema = registry.register(
  "TemplateInfo",
  z.object({
    id: z.string().openapi({
      description: "Template identifier",
      example: "passing-vehicle-invalid",
    }),
    displayName: z.string().openapi({
      description: "Display name of the template",
      example: "Invalid vehicle pass",
    }),
    description: z.string().openapi({
      description: "Template description",
      example: "Notification about the invalidity of the vehicle pass",
    }),
  })
);

const templatesResponseSchema = registry.register(
  "TemplatesResponse",
  z.object({
    templates: z.array(templateInfoSchema).openapi({
      description: "List of templates in the category",
    }),
  })
);

const templateExampleResponseSchema = registry.register(
  "TemplateExampleResponse",
  z.object({
    example: z.any().openapi({
      description: "Example data for the template",
    }),
  })
);

// Registration of template schemas
const schemaRegistry: Record<string, Record<string, z.ZodType<any>>> = {};

// For each category, get the list of templates and register their schemas
const categories = emailTemplateService.getCategories();

categories.forEach((categoryId) => {
  schemaRegistry[categoryId] = {};

  const templates = emailTemplateService.getTemplatesInCategory(categoryId);
  if (!templates) return;

  templates.forEach((templateId) => {
    const template = emailTemplateService.getTemplate(categoryId, templateId);
    if (!template || !template.schema) return;

    // Register the template schema
    const schema = template.schema;
    const schemaName = `${categoryId}_${templateId}`.replace(/-/g, "_");

    // Add openapi metadata for the schema fields
    schemaRegistry[categoryId][templateId] = registry.register(
      schemaName,
      schema
    );
  });
});

// Registration of API endpoints for all emails

// 1. Endpoint for list of categories
registry.registerPath({
  method: "get",
  path: "/api/v1/email/categories",
  tags: ["email"],
  summary: "Get list of email template categories",
  description: "Returns a list of all available email template categories",
  responses: {
    200: {
      description: "List of categories successfully received",
      content: {
        "application/json": {
          schema: categoriesResponseSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: errorResponseSchema,
        },
      },
    },
  },
});

// 2. Endpoint for list of templates in the category
registry.registerPath({
  method: "get",
  path: "/api/v1/email/categories/{category}/templates",
  tags: ["email"],
  summary: "Get list of templates in the category",
  description:
    "Returns a list of all available templates in the specified category",
  parameters: [
    {
      name: "category",
      in: "path",
      description: "Category identifier",
      required: true,
      schema: {
        type: "string",
      },
    },
  ],
  responses: {
    200: {
      description: "List of templates successfully received",
      content: {
        "application/json": {
          schema: templatesResponseSchema,
        },
      },
    },
    404: {
      description: "Category not found",
      content: {
        "application/json": {
          schema: errorResponseSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: errorResponseSchema,
        },
      },
    },
  },
});

// 3. Endpoint for example data for the template
registry.registerPath({
  method: "get",
  path: "/api/v1/email/categories/{category}/templates/{template}/example",
  tags: ["email"],
  summary: "Get example data for the template",
  description: "Returns an example of data for the specified template",
  parameters: [
    {
      name: "category",
      in: "path",
      description: "Category identifier",
      required: true,
      schema: {
        type: "string",
      },
    },
    {
      name: "template",
      in: "path",
      description: "Template identifier",
      required: true,
      schema: {
        type: "string",
      },
    },
  ],
  responses: {
    200: {
      description: "Example data successfully received",
      content: {
        "application/json": {
          schema: templateExampleResponseSchema,
        },
      },
    },
    404: {
      description: "Category or template not found",
      content: {
        "application/json": {
          schema: errorResponseSchema,
        },
      },
    },
    500: {
      description: "Internal server error",
      content: {
        "application/json": {
          schema: errorResponseSchema,
        },
      },
    },
  },
});

// 4. Dynamically create endpoints for rendering templates
categories.forEach((categoryId) => {
  const templates = emailTemplateService.getTemplatesInCategory(categoryId);
  if (!templates) return;

  templates.forEach((templateId) => {
    // Get the information about the template
    const templateInfo = emailTemplateService.getTemplateInfo(
      categoryId,
      templateId
    );
    if (!templateInfo) return;

    // Get the registered schema
    const registeredSchema = schemaRegistry[categoryId]?.[templateId];
    if (!registeredSchema) return;

    // Register the API path for rendering the template
    registry.registerPath({
      method: "post",
      path: `/api/v1/email/render/${categoryId}/${templateId}`,
      tags: ["email"],
      summary: `Rendering the "${templateInfo.displayName}" template`,
      description: templateInfo.description,
      request: {
        body: {
          content: {
            "application/json": {
              schema: registeredSchema,
            },
          },
        },
      },
      responses: {
        200: {
          description: "HTML content of the email successfully rendered",
          content: {
            "text/html": {
              schema: z.string(),
            },
          },
        },
        400: {
          description: "Validation error",
          content: {
            "application/json": {
              schema: validationErrorResponseSchema,
            },
          },
        },
        404: {
          description: "Template not found",
          content: {
            "application/json": {
              schema: errorResponseSchema,
            },
          },
        },
        500: {
          description: "Internal server error",
          content: {
            "application/json": {
              schema: errorResponseSchema,
            },
          },
        },
      },
    });
  });
});

// Check server health
registry.registerPath({
  method: "get",
  path: "/health",
  tags: ["system"],
  summary: "Check server health",
  description: "Returns the server status and current time",
  responses: {
    200: {
      description: "Server is healthy",
      content: {
        "application/json": {
          schema: healthResponseSchema,
        },
      },
    },
  },
});

// Generate OpenAPI documentation
const generator = new OpenApiGeneratorV3(registry.definitions);
const openApiDocument = generator.generateDocument(document);

export default openApiDocument;
