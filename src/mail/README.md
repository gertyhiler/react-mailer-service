# Email Templates Documentation

This directory contains all components and configuration for creating and displaying HTML emails using React Email.

## Directory Structure

```
src/mail/
├── emails/      # Email templates by categories
│   └── example/ # Example category
│       ├── @emails/   # Architectural boundary for examples
│       ├── components/# Category-specific components
│       ├── content/   # Content blocks for different email types
│       └── index.tsx  # Category definition and configuration
├── sections/    # Common sections for all emails
├── templates/   # Base templates
├── ui/          # UI components
└── config/      # Configuration (styles, assets)
```

## UI Components

UI components are located in the `ui/` directory and represent a set of reusable elements for creating emails:

- `Typography` - text components (headings, paragraphs, colored text)
- `Button` - action buttons
- `Link` - links
- `Card` - cards for grouping content
- `CommentBlock` - comment blocks
- `Code` - blocks for displaying code

Components from the `@react-email/components` library are also used:

- `Img` - images
- `Section` - email sections
- `Row` - rows for layout
- `Column` - columns for layout
- `Container` - container for content

### Usage Example:

```tsx
import { Typography, Button, Section } from "../ui";

function MyEmailContent() {
  return (
    <Section>
      <Typography.Heading>Email Heading</Typography.Heading>
      <Typography>Email text</Typography>
      <Button href="https://example.com">Action Button</Button>
    </Section>
  );
}
```

## Sections

Sections are located in the `sections/` directory and represent common blocks used in all emails:

- `LogoCaption` - logo caption
- `Contacts` - contact information block

## Templates

Base templates are located in the `templates/` directory and provide the basic email structure:

- `BaseTemplate` - main template for all emails, including:
  - Header
  - Preview
  - Main content
  - Footer with logo and contacts

## Configuration

Configuration files are located in the `config/` directory:

- `style.config.ts` - colors and styles for all templates
- `assets.config.ts` - links to images and icons

## Email Categories and Templates

Email templates are organized by categories in the `emails/` directory. Each category is a separate directory with a set of templates:

```
emails/
└── example/  # "example" category
    ├── @emails/               # Architectural boundary for examples
    ├── components/            # Components specific to this category
    ├── content/               # Content blocks for different email types
    └── index.tsx              # Category definition and configuration
```

### Email Category Structure

Each category contains:

1. **Components** - reusable elements for emails in this category
2. **Content** - content for different email types
3. **Index file** - category export and configuration
4. **@emails directory** - architectural boundary indicating what can be used for examples

### Email Template Structure

Each email template consists of:

1. **React component** - email content display
2. **Validation schema** (Zod) - template data structure definition
3. **Configuration** - metadata for API and template registration

## Creating a New Email Template

You can use the `create-template.js` script to quickly generate a new email template boilerplate:

```bash
node create-template.js
```

The script will guide you through the process of creating a new template by:

1. Showing available template categories
2. Asking for the name of the new content (in kebab-case)
3. Generating all necessary files and updating indexes

### Manual Creation Process

If you prefer to create templates manually, follow these steps:

#### 1. Define the Category

If the category already exists, proceed to the next step. To create a new category:

1. Create a new directory in `src/mail/emails/`
2. Create subdirectories `@emails/`, `components/`, and `content/`
3. Create an `index.tsx` file with the main category component

#### 2. Create Email Content

1. Create a new file in the `content/` directory of the corresponding category, for example:

```tsx
// src/mail/emails/my-category/content/new-template.tsx
import React from "react";
import { Typography, Section, Button } from "../../../ui";
import { z } from "zod";
import { TemplateConfig } from "../../../../types/template-config";

// Define data validation schema
const newTemplateSchema = z.object({
  title: z.string(),
  recipient: z.string(),
  actionLink: z.string(),
});

// Define props type based on schema
export type NewTemplateProps = z.infer<typeof newTemplateSchema>;

// Create component to display content
function NewTemplate({ title, recipient, actionLink }: NewTemplateProps) {
  return (
    <>
      <Section>
        <Typography.Heading>{title}</Typography.Heading>
        <Typography>Hello, {recipient}!</Typography>
        <Typography>Email content...</Typography>
        <Button href={actionLink}>Action</Button>
      </Section>
    </>
  );
}

// Add configuration for template registration
NewTemplate.config = {
  id: "new-template",
  displayName: "New Template Name",
  description: "New template description",
  schema: newTemplateSchema,
  example: {
    title: "Example title",
    recipient: "John Doe",
    actionLink: "https://example.com/action",
  },
} satisfies TemplateConfig<NewTemplateProps>;

export default NewTemplate;
```

#### 3. Register the Template in the Category

Update the category's `index.tsx` file to include the new template:

```tsx
// src/mail/emails/my-category/index.tsx
import { NewTemplate, NewTemplateProps } from "./content";

// ...existing code...

// Create wrapper function for the template
const NewTemplateWrapper = (
  props: TemplateAndContentProps<NewTemplateProps>
) => {
  return (
    <CategoryBaseTemplate title={props.title} preview={props.preview}>
      <NewTemplate {...props} />
    </CategoryBaseTemplate>
  );
};
CategoryName.NewTemplate = NewTemplateWrapper;

// Update category configuration
CategoryName.config = {
  id: "category-id",
  displayName: "Category Name",
  templates: {
    // ...existing templates...
    [NewTemplate.config.id]: {
      ...NewTemplate.config,
      component: NewTemplateWrapper,
    },
  },
} satisfies TemplateCategoryConfig;
```

#### 4. Export the Category

Make sure your category is exported in the `src/mail/emails/index.ts` file:

```tsx
// src/mail/emails/index.ts
import myCategory from "./my-category";

export default {
  // ...other categories...
  myCategory,
};
```

## API Configuration

Each template should contain configuration for API integration. The configuration is defined in the `config` property of the template component:

```tsx
YourTemplate.config = {
  // Template identifier (used in API URL)
  id: "your-template-id",

  // Template display name
  displayName: "Template Name",

  // Template description
  description: "Template description",

  // Zod validation schema for data
  schema: yourTemplateSchema,

  // Example data for test rendering
  example: {
    field1: "value1",
    field2: "value2",
  },
} satisfies TemplateConfig<YourTemplateProps>;
```

This configuration is used by the server for:

1. Registering the template in the API
2. Validating incoming data
3. Providing example data through the API
4. Generating documentation

## Types for Template Configuration

The project defines the following types for working with templates:

- `TemplateConfig<T>` - base template configuration
- `TemplateCategoryConfig` - template category configuration
- `TemplateConfigWithComponent<T>` - template configuration with component
- `TemplateAndContentProps<T>` - props for template component

## Examples

### Example Structure for "Automobile Transportation" Category

```
emails/automobile-transportation/
├── @emails/
│   └── index.ts              # Exports for examples
├── components/
│   └── contact-info.tsx      # Component with contact information
├── content/
│   ├── index.ts              # Templates export
│   ├── passing-vehicle-invalid.tsx  # Invalid pass template
│   └── passing-vehicle-expires.tsx  # Expiring pass template
└── index.tsx                 # Category definition
```

### Example of Base Category Component

```tsx
function AutomobileTransportation({
  children,
  title,
  preview,
}: React.ComponentProps<typeof BaseTemplate>) {
  return (
    <BaseTemplate title={title} preview={preview}>
      <Section>{children}</Section>
      <Section>
        <ContactInfo />
      </Section>
      <Section>
        <Contacts />
      </Section>
    </BaseTemplate>
  );
}
```

### Example of Category Configuration

```tsx
AutomobileTransportation.config = {
  id: "automobile-transportation",
  displayName: "Automobile Transportation",
  templates: {
    "passing-vehicle-invalid": {
      ...PassingVehicleInvalid.config,
      component: PassingVehicleInvalidTemplate,
    },
    "passing-vehicle-expires": {
      ...PassingVehicleExpires.config,
      component: PassingVehicleExpiresTemplate,
    },
  },
} satisfies TemplateCategoryConfig;
```
