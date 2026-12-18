import { createCatalog } from './model/template.js';
import { verificationCode } from './emails/account/auth/verification-code.js';
import { orderConfirmation } from './emails/shop/orders/order-confirmation.js';
import { requestUpdate } from './emails/support/requests/request-update.js';
export const catalog = createCatalog([
  verificationCode,
  orderConfirmation,
  requestUpdate,
]);
