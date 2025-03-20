#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");
const { execSync } = require("child_process");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const TEMPLATES_DIR = path.join(process.cwd(), "src/mail/emails");

// Function to convert kebab-case to CamelCase
function kebabToCamelCase(str) {
  return str
    .split("-")
    .map((part, index) => {
      if (index === 0) {
        return part.charAt(0).toUpperCase() + part.slice(1);
      }
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join("");
}

// Function to check if the string matches the kebab-case format
function isKebabCase(str) {
  return /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(str);
}

// Get list of available templates
function getTemplates() {
  const templates = [];
  const dirs = fs.readdirSync(TEMPLATES_DIR, { withFileTypes: true });

  for (const dir of dirs) {
    if (
      dir.isDirectory() &&
      !dir.name.startsWith("@") &&
      !dir.name.startsWith(".")
    ) {
      templates.push(dir.name);
    }
  }

  return templates;
}

// Generate content file content
function generateContentFile(contentName, camelCaseName) {
  return `import React from "react";
import { Typography, Section, Button } from "../../../ui";
import { z } from "zod";
import { TemplateConfig } from "../../../../types/template-config";

const ${camelCaseName.charAt(0).toLowerCase() + camelCaseName.slice(1)}Schema = z.object({
  /**
   * Example parameter
   */
  exampleParam: z.string(),
  /**
   * Another example parameter
   */
  anotherParam: z.string(),
});

export type ${camelCaseName}Props = z.infer<
  typeof ${camelCaseName.charAt(0).toLowerCase() + camelCaseName.slice(1)}Schema
>;

/**
 * ${camelCaseName} component
 * @param props
 * @param props.exampleParam - Example parameter
 * @param props.anotherParam - Another example parameter
 */
function ${camelCaseName}({
  exampleParam,
  anotherParam,
}: ${camelCaseName}Props) {
  return (
    <>
      <Section style={section}>
        <Typography.Heading style={heading}>
          New email title
        </Typography.Heading>
      </Section>
      <Section style={section}>
        <Typography>
          Пример текста с параметром: {exampleParam}
        </Typography>
        <Typography>
          Another parameter: {anotherParam}
        </Typography>
      </Section>
      <Section style={section}>
        <Button href="#">Action button</Button>
      </Section>
    </>
  );
}

const section: React.CSSProperties = {
  marginBottom: 24,
};

const heading: React.CSSProperties = {
  marginTop: 0,
  marginBottom: 0,
};

${camelCaseName}.config = {
  id: "${contentName}",
  displayName: "New email template",
  description: "Description of the new email template",
  schema: ${camelCaseName.charAt(0).toLowerCase() + camelCaseName.slice(1)}Schema,
  example: {
    exampleParam: "Example value",
    anotherParam: "Another value",
  },
} satisfies TemplateConfig<${camelCaseName}Props>;

export default ${camelCaseName};
`;
}

// Update content index file
function updateContentIndex(templateName, contentName, camelCaseName) {
  const contentIndexPath = path.join(
    TEMPLATES_DIR,
    templateName,
    "content",
    "index.ts"
  );
  let contentIndex = fs.readFileSync(contentIndexPath, "utf8");

  const newExports = `export { default as ${camelCaseName} } from "./${contentName}";
export type { ${camelCaseName}Props } from "./${contentName}";`;

  // Add new exports to the end of the file
  contentIndex = contentIndex.trim() + "\n" + newExports + "\n";

  fs.writeFileSync(contentIndexPath, contentIndex);
}

// Update template index file
function updateTemplateIndex(templateName, contentName, camelCaseName) {
  const templateIndexPath = path.join(TEMPLATES_DIR, templateName, "index.tsx");
  let templateIndex = fs.readFileSync(templateIndexPath, "utf8");

  // Add import
  const importRegex = /import \{([^}]+)\} from "\.\/content";/;
  const importMatch = templateIndex.match(importRegex);

  if (importMatch) {
    const newImport = importMatch[0].replace(
      "}",
      `\n  ${camelCaseName},\n  ${camelCaseName}Props,\n}`
    );
    templateIndex = templateIndex.replace(importRegex, newImport);
  }

  // Add template component
  const templateComponentCode = `
const ${camelCaseName}Template = (
  props: TemplateAndContentProps<${camelCaseName}Props>
) => {
  return (
    <${templateName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")} title={props.title} preview={props.preview}>
      <${camelCaseName} {...props} />
    </${templateName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")}>
  );
};
${templateName
  .split("-")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join("")}.${camelCaseName} = ${camelCaseName}Template;`;

  // Find where the component descriptions end and the config starts
  const configIndex = templateIndex.indexOf(
    `${templateName
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("")}.config`
  );
  if (configIndex !== -1) {
    const beforeConfig = templateIndex.substring(0, configIndex);
    const afterConfig = templateIndex.substring(configIndex);
    templateIndex = beforeConfig + templateComponentCode + "\n\n" + afterConfig;
  }

  // Update config
  const configRegex = /(templates: \{[^}]*)\}/s;
  const configMatch = templateIndex.match(configRegex);

  if (configMatch) {
    const newConfig =
      configMatch[1] +
      `,\n    [${camelCaseName}.config.id]: {
      ...${camelCaseName}.config,
      component: ${camelCaseName}Template,
    }\n  }`;
    templateIndex = templateIndex.replace(configRegex, newConfig);
  }

  fs.writeFileSync(templateIndexPath, templateIndex);
}

// Update example index file
function updateExampleIndex(templateName, contentName, camelCaseName) {
  const exampleIndexPath = path.join(
    TEMPLATES_DIR,
    templateName,
    "@emails",
    "index.ts"
  );
  let exampleIndex = fs.readFileSync(exampleIndexPath, "utf8");

  const newExport = `export { default as ${camelCaseName}Example } from "../content/${contentName}";`;

  // Add new export after the Content section
  const contentSectionIndex = exampleIndex.indexOf("// Content");
  if (contentSectionIndex !== -1) {
    const beforeContentSection = exampleIndex.substring(0, contentSectionIndex);
    let afterContentSection = exampleIndex.substring(contentSectionIndex);

    // Find the end of the content exports block
    const lines = afterContentSection.split("\n");
    let insertIndex = 0;

    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === "" || !lines[i].startsWith("export")) {
        insertIndex = i;
        break;
      }
      if (i === lines.length - 1) {
        insertIndex = lines.length;
      }
    }

    lines.splice(insertIndex, 0, newExport);
    afterContentSection = lines.join("\n");

    exampleIndex = beforeContentSection + afterContentSection;
  } else {
    // If we don't find the Content section, just add it to the end
    exampleIndex = exampleIndex.trim() + "\n" + newExport + "\n";
  }

  fs.writeFileSync(exampleIndexPath, exampleIndex);
}

// Main script logic
async function main() {
  try {
    // 1. Get list of templates
    const templates = getTemplates();

    console.log("Available templates:");
    templates.forEach((template, index) => {
      console.log(`${index + 1}. ${template}`);
    });

    // 2. Select template
    const selectTemplate = () => {
      return new Promise((resolve) => {
        rl.question("Select template number: ", (answer) => {
          const index = parseInt(answer, 10) - 1;
          if (isNaN(index) || index < 0 || index >= templates.length) {
            console.log("Invalid selection. Please try again.");
            resolve(selectTemplate());
          } else {
            resolve(templates[index]);
          }
        });
      });
    };

    const selectedTemplate = await selectTemplate();
    console.log(`Selected template: ${selectedTemplate}`);

    // 3. Ask for the name of the new content
    const askContentName = () => {
      return new Promise((resolve) => {
        rl.question(
          "Enter the name for the new content in kebab-case (e.g. new-content-name): ",
          (answer) => {
            if (!isKebabCase(answer)) {
              console.log(
                "Error: name must be in kebab-case (e.g. new-content-name)"
              );
              resolve(askContentName());
            } else {
              resolve(answer);
            }
          }
        );
      });
    };

    const contentName = await askContentName();
    console.log(`Content name: ${contentName}`);

    // 4. Convert kebab-case to CamelCase
    const camelCaseName = kebabToCamelCase(contentName);

    // 5. Create content directory if it doesn't exist
    const contentDir = path.join(TEMPLATES_DIR, selectedTemplate, "content");
    if (!fs.existsSync(contentDir)) {
      fs.mkdirSync(contentDir, { recursive: true });
    }

    // 6. Create content file
    const contentFilePath = path.join(contentDir, `${contentName}.tsx`);
    fs.writeFileSync(
      contentFilePath,
      generateContentFile(contentName, camelCaseName)
    );
    console.log(`Content file created: ${contentFilePath}`);

    // 7. Check if the content index file exists, if not - create it
    const contentIndexPath = path.join(contentDir, "index.ts");
    if (!fs.existsSync(contentIndexPath)) {
      fs.writeFileSync(contentIndexPath, "");
    }

    // 8. Update content index file
    updateContentIndex(selectedTemplate, contentName, camelCaseName);
    console.log(`Content index file updated`);

    // 9. Update template index file
    updateTemplateIndex(selectedTemplate, contentName, camelCaseName);
    console.log(`Template index file updated`);

    // 10. Check if the @example directory exists, if it does - update its index
    const exampleDir = path.join(TEMPLATES_DIR, selectedTemplate, "@example");
    if (fs.existsSync(exampleDir)) {
      const exampleIndexPath = path.join(exampleDir, "index.ts");
      if (fs.existsSync(exampleIndexPath)) {
        updateExampleIndex(selectedTemplate, contentName, camelCaseName);
        console.log(`Example index file updated`);
      }
    }

    console.log("\nSuccessfully created new content!");
    console.log(`Content name: ${contentName}`);
    console.log(`Component name: ${camelCaseName}`);
  } catch (err) {
    console.error("An error occurred:", err);
  } finally {
    rl.close();
  }
}

main();
