import { ZodError } from "zod";

/**
 * Service for handling validation errors
 */
class ErrorService {
  /**
   * Formats the Zod validation errors into a unified format
   * @param error The Zod validation error
   * @returns The formatted object with errors
   */
  public formatZodError(error: ZodError) {
    return {
      errors: error.errors.map((err) => ({
        path: err.path.join("."),
        message: err.message,
        code: err.code,
      })),
    };
  }
}

export default new ErrorService();
