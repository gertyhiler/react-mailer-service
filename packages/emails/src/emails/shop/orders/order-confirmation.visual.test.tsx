import { catalog, renderTemplate } from '@email-kit/emails';
import { runTemplateVisualTests } from '@email-kit/testing';
runTemplateVisualTests({
  catalog,
  render: renderTemplate,
  id: 'shop/orders/order-confirmation',
});
