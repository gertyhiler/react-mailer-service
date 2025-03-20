# React Email Service

Microservice for generating and sending HTML emails using [React Email](https://react.email/) and [Express](https://expressjs.com/).

## Installation

```bash
# Installing dependencies using pnpm (recommended)
pnpm install

# Or using npm
npm install
```

## Starting the Server

```bash
# Normal start
pnpm server

# Start in development mode with automatic restart when files change
pnpm server:dev
```

The server will run on port 5424 (or on the port specified in the PORT environment variable).

## Demo Project

The project includes examples of UI components for emails:

- Typography (headings, subheadings, regular text, colored text)
- Buttons (various sizes and styles)
- Links
- Cards and sections
- Code blocks
- Contacts and other ready-made components

To view the demo templates, run:

```bash
pnpm dev
```

And open your browser at http://localhost:3000

## API

### Server Health Check

**Endpoint:** `GET /health`

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2023-11-01T12:34:56.789Z"
}
```

### Get Template Categories List

**Endpoint:** `GET /api/v1/email/categories`

**Response:**

```json
{
  "categories": [
    {
      "id": "example",
      "displayName": "Template Examples"
    }
  ]
}
```

### Get Templates List in a Category

**Endpoint:** `GET /api/v1/email/categories/:category/templates`

**URL Parameters:**

- `category` - category identifier

**Response:**

```json
{
  "templates": [
    {
      "id": "passing-vehicle-expires",
      "displayName": "Pass Expiration",
      "description": "Notification about vehicle pass expiration"
    }
  ]
}
```

### Get Example Data for a Template

**Endpoint:** `GET /api/v1/email/categories/:category/templates/:template/example`

**URL Parameters:**

- `category` - category identifier
- `template` - template identifier

**Response:**

```json
{
  "example": {
    "passingId": "12345",
    "vehicleModel": "KamAZ",
    "vehicleStateNumber": "A 123 BC 99",
    "expirationDate": "15.01.2026",
    "renewalLink": "https://example.com/renew"
  }
}
```

### Render Email Template

**Endpoint:** `POST /api/v1/email/render/:category/:template`

**URL Parameters:**

- `category` - category identifier
- `template` - template identifier

**Request Example:**

```bash
curl -X POST -H "Content-Type: application/json" -d '{
  "passingId": "12345",
  "vehicleModel": "KamAZ",
  "vehicleStateNumber": "A 123 BC 99",
  "expirationDate": "15.01.2026",
  "renewalLink": "https://example.com/renew"
}' http://localhost:5424/api/v1/email/render/example/passing-vehicle-expires
```

**Response:** HTML code of the email

## Development

### Project Structure

```
emails/                # Email templates for preview
src/
├── mail/              # Components and utilities for emails
│   ├── emails/        # Email templates by categories
│   │   └── example/   # Example category
│   │       ├── @emails/     # Architectural boundary for examples
│   │       ├── components/  # Components for the category
│   │       ├── content/     # Content for different email types
│   │       └── index.tsx    # Category definition and configuration
│   │
│   ├── sections/      # Common email sections
│   ├── templates/     # Base templates
│   ├── ui/            # UI components
│   └── config/        # Configuration
│
├── server/            # Server part
│   ├── controllers/   # API controllers
│   ├── routes/        # API routes
│   ├── services/      # Services
│   ├── middlewares/   # Middleware
│   ├── models/        # Data models
│   ├── types/         # TypeScript types
│   ├── utils/         # Helper functions
│   └── config/        # Server configuration
│
└── types/             # Common project types
```

### Creating New Email Templates

1. Create a new component in the `src/mail/emails/your-category/content/` directory
2. Use components from `src/mail/ui` to create the UI
3. Define a data validation schema using [Zod](https://zod.dev/)
4. Export the component and add configuration in the format:

```tsx
YourTemplate.config = {
  id: "your-template-id",
  displayName: "Template Name",
  description: "Template description",
  schema: yourTemplateSchema,
  example: {
    field1: "value1",
    field2: "value2",
  },
} satisfies TemplateConfig<YourTemplateProps>;
```

5. Register the template in the category (in the category's `index.tsx` file)

## Docker

### Building and Running with Docker

```bash
# Build image
pnpm docker:build

# Run container
pnpm docker:run
```

### Using Docker Compose

```bash
pnpm docker:compose
```

## Documentation

Additional documentation is available in the project:

- [Template and Component Documentation](src/mail/README.md)
- [Server Documentation](src/server/README.md)
- [OpenAPI Documentation](http://localhost:5424/api/v1/docs) (when the server is running)

## Libraries Used

- [React Email](https://react.email/) - framework for creating HTML emails using React
- [Express](https://expressjs.com/) - web framework for Node.js
- [Zod](https://zod.dev/) - data validation library
- [TypeScript](https://www.typescriptlang.org/) - typed JavaScript
- [@react-email/components](https://github.com/resend/react-email) - base components for React Email
- [Swagger UI Express](https://github.com/scottie1984/swagger-ui-express) - API documentation in OpenAPI format

## Requirements

- Node.js 18 or higher
- pnpm 9 or higher (recommended) or npm

## License

MIT
