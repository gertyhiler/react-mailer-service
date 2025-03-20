import { render } from "@react-email/components";
import { z } from "zod";
import React from "react";
import type {
  TemplateCategoryConfig,
  TemplateConfig,
} from "../../types/template-config";

// Import the map of email categories
import emails from "../../mail/emails";
/**
 * Service for working with email templates
 */
class EmailTemplateService {
  private categories: Record<string, TemplateCategoryConfig> = {};
  private initialized = false;

  constructor() {
    this.initializeTemplates();
  }

  /**
   * Initializes the available email templates from the configuration
   */
  private initializeTemplates() {
    if (this.initialized) return;

    try {
      // Create the map of categories from the imported data
      for (const [key, category] of Object.entries(emails)) {
        if (category && category.config) {
          this.categories[category.config.id] = category.config;
        }
      }

      this.initialized = true;
    } catch (error) {
      console.error("Error initializing templates:", error);
    }
  }

  /**
   * Gets the list of all email categories
   * @returns The array of category identifiers
   */
  public getCategories(): string[] {
    return Object.keys(this.categories);
  }

  /**
   * Gets the information about the email category
   * @param categoryId The identifier of the category
   * @returns The information about the category or null if the category is not found
   */
  public getCategoryInfo(
    categoryId: string
  ): { id: string; displayName: string } | null {
    const category = this.categories[categoryId];
    if (!category) return null;

    return {
      id: category.id,
      displayName: category.displayName,
    };
  }

  /**
   * Gets the list of all templates in the category
   * @param categoryId The identifier of the category
   * @returns The array of template identifiers or null if the category is not found
   */
  public getTemplatesInCategory(categoryId: string): string[] | null {
    if (!this.categories[categoryId]) {
      return null;
    }
    return Object.keys(this.categories[categoryId].templates);
  }

  /**
   * Gets the information about the template in the category
   * @param categoryId The identifier of the category
   * @param templateId The identifier of the template
   * @returns The information about the template or null if the template is not found
   */
  public getTemplateInfo(
    categoryId: string,
    templateId: string
  ): Omit<TemplateConfig<any>, "component" | "schema"> | null {
    if (!this.hasTemplate(categoryId, templateId)) {
      return null;
    }

    const template = this.categories[categoryId].templates[templateId];
    return {
      id: template.id,
      displayName: template.displayName,
      description: template.description,
      example: template.example,
    };
  }

  /**
   * Checks if the template exists
   * @param categoryId The identifier of the category
   * @param templateId The identifier of the template
   * @returns true if the template exists
   */
  public hasTemplate(categoryId: string, templateId: string): boolean {
    return !!(
      this.categories[categoryId] &&
      this.categories[categoryId].templates[templateId]
    );
  }

  /**
   * Gets the template by the category and template identifiers
   * @param categoryId The identifier of the category
   * @param templateId The identifier of the template
   * @returns The template or null if the template is not found
   */
  public getTemplate(
    categoryId: string,
    templateId: string
  ): (TemplateConfig<any> & { component: React.ComponentType<any> }) | null {
    if (!this.hasTemplate(categoryId, templateId)) {
      return null;
    }
    return this.categories[categoryId].templates[templateId];
  }

  /**
   * Gets the validation schema for the template
   * @param categoryId The identifier of the category
   * @param templateId The identifier of the template
   * @returns The validation schema or null if the template is not found
   */
  public getSchema(
    categoryId: string,
    templateId: string
  ): z.ZodType<any> | null {
    const template = this.getTemplate(categoryId, templateId);
    return template ? template.schema : null;
  }

  /**
   * Validates the data according to the template schema
   * @param schema The validation schema
   * @param data The data to validate
   * @returns The validation result
   */
  public validateData(schema: z.ZodType<any>, data: any) {
    return schema.safeParse(data);
  }

  /**
   * Renders the template in HTML
   * @param component The template component
   * @param data The data for the template
   * @returns The HTML string
   */
  public renderTemplate(component: React.ComponentType<any>, data: any) {
    return render(React.createElement(component, data));
  }

  /**
   * Gets the example data for the template
   * @param categoryId The identifier of the category
   * @param templateId The identifier of the template
   * @returns The example data or null if the template is not found
   */
  public getTemplateExample(
    categoryId: string,
    templateId: string
  ): any | null {
    const template = this.getTemplate(categoryId, templateId);
    return template ? template.example : null;
  }
}

export default new EmailTemplateService();
