import { z } from 'zod';
import { defineTemplate } from '../../../model/template.js';
import { BaseLayout } from '../../../layouts/base-layout.js';
import { DetailCard } from '../../../components/detail-card.js';
import { Title, Typography } from '../../../ui/index.js';
const schema = z.strictObject({
  name: z.string().min(1).max(100),
  reference: z.string().min(1).max(60),
  message: z.string().min(1).max(2000),
  manager: z
    .strictObject({ name: z.string().min(1).max(100), email: z.email() })
    .optional(),
});
export function RequestUpdate(props: z.output<typeof schema>) {
  return (
    <BaseLayout preview={`Update on request ${props.reference}`}>
      <Title>An update on your request</Title>
      <Typography>Hello {props.name},</Typography>
      <Typography>{props.message}</Typography>
      <Typography>Reference: {props.reference}</Typography>
      {props.manager && (
        <DetailCard label="YOUR CONTACT">
          <Typography>
            {props.manager.name}
            <br />
            {props.manager.email}
          </Typography>
        </DetailCard>
      )}
    </BaseLayout>
  );
}
export const requestUpdate = defineTemplate({
  service: 'support',
  category: 'requests',
  id: 'request-update',
  name: 'Request update',
  description: 'A notification with an optional contact block.',
  schema,
  component: RequestUpdate,
  example: {
    name: 'Alex',
    reference: 'REQ-208',
    message: 'We have reviewed your request. Your documents are ready.',
    manager: { name: 'Jamie', email: 'jamie@example.com' },
  },
  scenarios: {
    'without-manager': {
      name: 'Alex',
      reference: 'REQ-209',
      message:
        'Your request has been received. We will send you another update shortly.',
    },
  },
});
