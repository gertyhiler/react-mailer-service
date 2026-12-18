import { z } from 'zod';
import { defineTemplate } from '../../../model/template.js';
import { BaseLayout } from '../../../layouts/base-layout.js';
import { DetailCard } from '../../../components/detail-card.js';
import { Title, Typography } from '../../../ui/index.js';
const schema = z.strictObject({
  name: z.string().min(1).max(100),
  code: z.string().regex(/^\d{6}$/),
  expiresInMinutes: z.number().int().min(1).max(60).default(10),
});
export function VerificationCode(props: z.output<typeof schema>) {
  return (
    <BaseLayout preview="Your sign-in code">
      <Title>Confirm your sign-in</Title>
      <Typography>Hello {props.name}, use this code to continue.</Typography>
      <DetailCard label="YOUR CODE">
        <Typography
          style={{
            fontSize: 32,
            letterSpacing: '6px',
            fontWeight: 700,
            margin: '8px 0',
          }}
        >
          {props.code}
        </Typography>
      </DetailCard>
      <Typography>
        This code expires in {props.expiresInMinutes} minutes. If you did not
        request it, you can ignore this email.
      </Typography>
    </BaseLayout>
  );
}
export const verificationCode = defineTemplate({
  service: 'account',
  category: 'auth',
  id: 'verification-code',
  name: 'Verification code',
  description: 'A short-lived sign-in code.',
  schema,
  component: VerificationCode,
  example: { name: 'Alex', code: '123456' },
  scenarios: {
    'long-name': {
      name: 'Alexandra Morgan-Williams',
      code: '654321',
      expiresInMinutes: 5,
    },
  },
});
