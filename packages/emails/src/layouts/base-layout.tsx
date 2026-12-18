import {
  Body,
  Container,
  Head,
  Html,
  Preview,
  Section,
  Text,
} from 'react-email';
import type { ReactNode } from 'react';
import { styles } from '../config/styles.js';
export function BaseLayout({
  preview,
  children,
}: {
  preview: string;
  children: ReactNode;
}) {
  return (
    <Html lang="en">
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: styles.colors.canvas,
          fontFamily: styles.font,
          margin: 0,
          color: styles.colors.ink,
        }}
      >
        <Container
          style={{
            maxWidth: styles.width,
            margin: '32px auto',
            backgroundColor: styles.colors.paper,
            border: `1px solid ${styles.colors.border}`,
            borderRadius: 8,
          }}
        >
          <Section style={{ padding: '32px 32px 0' }}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '2px',
                color: styles.colors.muted,
              }}
            >
              EXAMPLE COMPANY
            </Text>
          </Section>
          <Section style={{ padding: '16px 32px 32px' }}>{children}</Section>
          <Section
            style={{
              padding: '16px 32px',
              borderTop: `1px solid ${styles.colors.border}`,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                lineHeight: '18px',
                color: styles.colors.muted,
              }}
            >
              A neutral example from the developer email toolkit.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
