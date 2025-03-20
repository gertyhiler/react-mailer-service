import express from "express";

import swaggerController from "../controllers/swagger.controller";
import emailTemplateController from "../controllers/email-template.controller";

const api_v1_router = express.Router();

// Routes for API documentation
api_v1_router.use(
  "/docs",
  swaggerController.getServe(),
  swaggerController.getUi
);

// Route for getting the list of email template categories
api_v1_router.get("/email/categories", async (req, res) => {
  emailTemplateController.getCategories(req, res);
});

// Route for getting the list of templates in a category
api_v1_router.get("/email/categories/:category/templates", async (req, res) => {
  emailTemplateController.getTemplatesInCategory(req, res);
});

// Route for getting the example data for a template
api_v1_router.get(
  "/email/categories/:category/templates/:template/example",
  async (req, res) => {
    emailTemplateController.getTemplateExample(req, res);
  }
);

// Route for rendering email templates
api_v1_router.post("/email/render/:category/:template", async (req, res) => {
  await emailTemplateController.renderTemplate(req, res);
});

export default api_v1_router;
