import type { ReactNode } from 'react';
import { Section, Typography } from '../ui/index.js';
import { styles } from '../config/styles.js';
export function DetailCard({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <Section
      style={{
        padding: '16px 20px',
        backgroundColor: styles.colors.canvas,
        borderRadius: 6,
        margin: '24px 0',
      }}
    >
      <Typography
        style={{ margin: 0, fontSize: 12, color: styles.colors.muted }}
      >
        {label}
      </Typography>
      {children}
    </Section>
  );
}
