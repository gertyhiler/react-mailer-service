# Server Documentation

The server part of the email sending microservice is built on Express and provides an API for rendering HTML emails based on React templates.

## Server Structure

```
src/server/
├── controllers/   # Controllers for handling requests
├── middlewares/   # Middleware functions
├── models/        # Data models
├── routes/        # API route definitions
├── services/      # Business logic services
├── types/         # TypeScript types and interfaces
├── utils/         # Helper functions
├── config/        # Configuration files
├── index.ts       # Main server file
└── start.ts       # Server startup file
```

## API Endpoints

### Health Check

**Endpoint:** `GET /health`

**Response:**

```json
{
  "status": "ok",
  "timestamp": "2023-11-01T12:34:56.789Z"
}
```

### Email Template Categories

**Endpoint:** `GET /api/v1/email/categories`

**Description:** Returns a list of available email template categories.

**Response:**

```json
{
  "categories": [
    {
      "id": "automobile-transportation",
      "displayName": "Automobile Transportation"
    }
  ]
}
```

### Templates in Category

**Endpoint:** `GET /api/v1/email/categories/:category/templates`

**Description:** Returns a list of available templates in the specified category.

**Path Parameters:**

- `category` - category identifier

**Response:**

```json
{
  "templates": [
    {
      "id": "passing-vehicle-invalid",
      "displayName": "Invalid Pass",
      "description": "Email about an invalid vehicle pass"
    },
    {
      "id": "passing-vehicle-expired",
      "displayName": "Expiring Pass",
      "description": "Email about an expiring vehicle pass"
    }
  ]
}
```

### Template Example Data

**Endpoint:** `GET /api/v1/email/categories/:category/templates/:template/example`

**Description:** Returns example data for the specified template.

**Path Parameters:**

- `category` - category identifier
- `template` - template identifier

**Response:**

```json
{
  "example": {
    "companyName": "Test Company",
    "passingId": "TEST-12345",
    "preview": "Test Pass",
    "renewalLink": "https://example.com/renew",
    "title": "Pass Invalid",
    "vehicleModel": "Test Model",
    "vehicleStateNumber": "A123BC77"
  }
}
```

### Template Rendering

**Endpoint:** `POST /api/v1/email/render/:category/:template`

**Description:** Renders an HTML email based on the specified template and data.

**Path Parameters:**

- `category` - category identifier
- `template` - template identifier

**Request Body:** Object with data for the template

**Example Request:**

```bash
curl -X POST -H "Content-Type: application/json" -d '{
  "companyName": "Test Company",
  "passingId": "TEST-12345",
  "preview": "Test Pass",
  "renewalLink": "https://example.com/renew",
  "title": "Pass Invalid",
  "vehicleModel": "Test Model",
  "vehicleStateNumber": "A123BC77"
}' http://localhost:5424/api/v1/email/render/automobile-transportation/passing-vehicle-invalid
```

**Response:** HTML code of the email

## Key Components

### EmailTemplateController

Controller for handling requests to the email template API. Main methods:

- `renderTemplate` - rendering HTML email based on template and data
- `getCategories` - getting a list of template categories
- `getTemplatesInCategory` - getting a list of templates in a category
- `getTemplateExample` - getting example data for a template

### EmailTemplateService

Service for working with email templates. Main methods:

- `renderTemplate` - rendering HTML email by component and data
- `getCategories` - getting a list of template categories
- `getTemplatesInCategory` - getting a list of templates in a category
- `getTemplate` - getting a template component by category and name
- `validateData` - validating template data according to schema

### SwaggerController and Service

Controller and service for OpenAPI documentation, available at `/api/v1/docs`.

## Development

### Adding a New API Endpoint

1. Define a new route in the file `src/server/routes/v1.router.ts`
2. Create a controller in the `src/server/controllers` directory (or use an existing one)
3. Implement business logic in the corresponding service

### Automatic Server Restart

For development convenience, nodemon is used to automatically restart the server when files are changed.

```bash
pnpm server:dev
```

### Watched Files

- `src/server/**/*` - all files in the src/server directory
- `src/mail/**/*` - all email template and component files

## Security and Performance

### Production Recommendations

1. **HTTPS** - always use HTTPS in production
2. **Authentication** - add authentication to protect the API
3. **Logging** - set up logging for important events and errors
4. **Monitoring** - add monitoring to track performance
5. **Rate Limiting** - use middleware to limit the number of requests
6. **Data Validation** - always validate input data (Zod is used in the current implementation)

## Docker

### Building and Running with Docker

```bash
# Building the image
docker build -t email-service .

# Running the container
docker run -p 5424:5424 email-service
```

### Using Docker Compose

```bash
docker-compose up -d
```
