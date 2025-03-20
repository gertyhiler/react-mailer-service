import SwaggerService from "../services/swagger.service";
import { Request, Response, NextFunction } from "express";
class SwaggerController {
  private swaggerService: SwaggerService;

  constructor() {
    this.swaggerService = new SwaggerService();
    this.getUi = this.getUi.bind(this);
  }

  /**
   * Handles the request to get the UI for the swagger
   * @param req Express request
   * @param res Express response
   * @param next NextFunction
   */
  getUi(req: Request, res: Response, next: NextFunction) {
    this.swaggerService.getUi(req, res, next);
  }

  /**
   * Handles the request to serve the swagger
   * @returns The swagger service
   */
  getServe = () => {
    return this.swaggerService.serve();
  };
}

export default new SwaggerController();
