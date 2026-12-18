export { catalog } from './catalog.js';
export {
  renderTemplate,
  UnknownTemplateError,
  InvalidTemplateDataError,
} from './render.js';
export {
  defineTemplate,
  createCatalog,
  templateKey,
} from './model/template.js';
export type { CatalogEntry, Identity, Template } from './model/template.js';
