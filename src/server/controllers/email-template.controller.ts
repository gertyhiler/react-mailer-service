import { Request, Response } from "express";
import emailTemplateService from "../services/email-template.service";
import errorService from "../services/error.service";

class EmailTemplateController {
  /**
   * Handles the request to render an email template
   * @param req Express request
   * @param res Express response
   */
  public async renderTemplate(req: Request, res: Response) {
    try {
      const { category, template } = req.params;
      const data = req.body;

      // Check if the template exists
      if (!emailTemplateService.hasTemplate(category, template)) {
        return res.status(404).json({
          error: "Template not found",
          message: `Template ${category}/${template} not found`,
        });
      }

      // Get the template by category and name
      const emailTemplate = emailTemplateService.getTemplate(
        category,
        template
      );

      if (!emailTemplate) {
        return res.status(404).json({
          error: "Template not found",
          message: `Template ${category}/${template} not found`,
        });
      }

      // Get the validation schema from the template
      const schema = emailTemplate.schema;

      if (!schema) {
        return res.status(500).json({
          error: "Schema not found",
          message: `Schema for template ${category}/${template} not found`,
        });
      }

      // Validate the data
      const validationResult = emailTemplateService.validateData(schema, data);

      if (!validationResult.success) {
        // Format the validation errors
        const errors = errorService.formatZodError(validationResult.error);
        return res.status(400).json(errors);
      }

      // Render the template in HTML
      const html = await emailTemplateService.renderTemplate(
        emailTemplate.component,
        validationResult.data
      );

      // Send the HTML in the response
      return res.status(200).header("Content-Type", "text/html").send(html);
    } catch (error) {
      console.error("Error rendering email template:", error);
      return res.status(500).json({
        error: "Internal Server Error",
        message: "An error occurred while rendering the email template",
      });
    }
  }

  /**
   * Returns the list of available email template categories
   * @param req Express request
   * @param res Express response
   */
  public getCategories(req: Request, res: Response) {
    try {
      const categoryIds = emailTemplateService.getCategories();

      // Get the information about each category
      const categories = categoryIds
        .map((id) => {
          const info = emailTemplateService.getCategoryInfo(id);
          return info ? { id: info.id, displayName: info.displayName } : null;
        })
        .filter(Boolean);

      return res.status(200).json({ categories });
    } catch (error) {
      console.error("Error getting template categories:", error);
      return res.status(500).json({
        error: "Internal Server Error",
        message: "An error occurred while getting template categories",
      });
    }
  }

  /**
   * Returns the list of available templates in the category
   * @param req Express request
   * @param res Express response
   */
  public getTemplatesInCategory(req: Request, res: Response) {
    try {
      const { category } = req.params;
      const templateIds = emailTemplateService.getTemplatesInCategory(category);

      if (!templateIds) {
        return res.status(404).json({
          error: "Category not found",
          message: `Category ${category} not found`,
        });
      }

      // Get the information about each template
      const templates = templateIds
        .map((id) => {
          const info = emailTemplateService.getTemplateInfo(category, id);
          return info
            ? {
                id,
                displayName: info.displayName,
                description: info.description,
              }
            : null;
        })
        .filter(Boolean);

      return res.status(200).json({ templates });
    } catch (error) {
      console.error("Error getting templates in category:", error);
      return res.status(500).json({
        error: "Internal Server Error",
        message: "An error occurred while getting templates in category",
      });
    }
  }

  /**
   * Returns the example data for the template
   * @param req Express request
   * @param res Express response
   */
  public getTemplateExample(req: Request, res: Response) {
    try {
      const { category, template } = req.params;

      // Check if the template exists
      if (!emailTemplateService.hasTemplate(category, template)) {
        return res.status(404).json({
          error: "Template not found",
          message: `Template ${category}/${template} not found`,
        });
      }

      const example = emailTemplateService.getTemplateExample(
        category,
        template
      );

      return res.status(200).json({ example });
    } catch (error) {
      console.error("Error getting template example:", error);
      return res.status(500).json({
        error: "Internal Server Error",
        message: "An error occurred while getting template example",
      });
    }
  }
}

export default new EmailTemplateController();
