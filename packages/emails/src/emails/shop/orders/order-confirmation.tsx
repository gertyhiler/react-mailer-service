import { z } from 'zod';
import { defineTemplate } from '../../../model/template.js';
import { BaseLayout } from '../../../layouts/base-layout.js';
import {
  Title,
  Typography,
  Button,
  Section,
  Row,
  Column,
  Hr,
} from '../../../ui/index.js';
const schema = z.strictObject({
  orderId: z.string().min(1).max(60),
  items: z
    .array(
      z.strictObject({
        name: z.string().min(1).max(200),
        quantity: z.number().int().min(1).max(1000),
        unitPriceCents: z.number().int().min(0).max(100000000),
      }),
    )
    .min(1)
    .max(100),
  orderUrl: z
    .url()
    .refine(
      (value) => new URL(value).protocol === 'https:',
      'Use an HTTPS URL',
    ),
});
const money = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    cents / 100,
  );
export function OrderConfirmation(props: z.output<typeof schema>) {
  const total = props.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceCents,
    0,
  );
  return (
    <BaseLayout preview={`Order ${props.orderId} is confirmed`}>
      <Title>Your order is confirmed</Title>
      <Typography>
        Order {props.orderId}. Here is what is on its way.
      </Typography>
      <Section>
        {props.items.map((item, index) => (
          <Row key={index}>
            <Column>
              <Typography>
                {item.name} × {item.quantity}
              </Typography>
            </Column>
            <Column align="right">
              <Typography>
                {money(item.quantity * item.unitPriceCents)}
              </Typography>
            </Column>
          </Row>
        ))}
      </Section>
      <Hr />
      <Typography style={{ fontWeight: 700 }}>Total: {money(total)}</Typography>
      <Button href={props.orderUrl}>View your order</Button>
    </BaseLayout>
  );
}
export const orderConfirmation = defineTemplate({
  service: 'shop',
  category: 'orders',
  id: 'order-confirmation',
  name: 'Order confirmation',
  description:
    'Order details with repeated line items. orderUrl must use HTTPS.',
  schema,
  component: OrderConfirmation,
  example: {
    orderId: 'EX-1042',
    items: [{ name: 'Notebook', quantity: 2, unitPriceCents: 1200 }],
    orderUrl: 'https://example.com/orders/EX-1042',
  },
  scenarios: {
    'multiple-items': {
      orderId: 'EX-1043',
      items: [
        { name: 'Notebook', quantity: 2, unitPriceCents: 1200 },
        { name: 'Pencil set', quantity: 1, unitPriceCents: 850 },
        {
          name: 'A very long product name that demonstrates wrapping in the order summary',
          quantity: 3,
          unitPriceCents: 350,
        },
      ],
      orderUrl: 'https://example.com/orders/EX-1043',
    },
  },
});
