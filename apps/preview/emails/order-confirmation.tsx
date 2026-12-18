import { orderConfirmation } from '../../../packages/emails/src/emails/shop/orders/order-confirmation.js';
export default function Preview() {
  return orderConfirmation.create(orderConfirmation.example);
}
