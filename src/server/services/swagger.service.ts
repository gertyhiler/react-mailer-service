import swaggerUi, { JsonObject } from "swagger-ui-express";
import { Request, Response, NextFunction } from "express";
import swaggerSchemas from "../config/zod-to-swagger";
export default class SwaggerService {
  private swaggerDocument: JsonObject;
  private swaggerUi: typeof swaggerUi;

  constructor() {
    this.swaggerDocument = swaggerSchemas;
    this.swaggerUi = swaggerUi;
  }

  /**
   * Handles the request to get the UI for the swagger
   * @param req Express request
   * @param res Express response
   * @param next NextFunction
   */
  getUi(req: Request, res: Response, next: NextFunction) {
    this.swaggerUi.setup(this.swaggerDocument)(req, res, next);
  }

  /**
   * Serves the swagger
   * @returns The swagger service
   */
  serve() {
    return this.swaggerUi.serve;
  }
}
