import {
  Button as EmailButton,
  Heading,
  Text,
  Link as EmailLink,
} from 'react-email';
import type { ComponentProps } from 'react';
import { styles } from '../config/styles.js';
export { Section, Row, Column, Hr } from 'react-email';
export function Typography(props: ComponentProps<typeof Text>) {
  return (
    <Text
      {...props}
      style={{
        fontSize: 16,
        lineHeight: '26px',
        color: styles.colors.ink,
        ...props.style,
      }}
    />
  );
}
export function Title(props: ComponentProps<typeof Heading>) {
  return (
    <Heading
      as="h1"
      {...props}
      style={{
        fontSize: 28,
        lineHeight: '36px',
        margin: '0 0 24px',
        ...props.style,
      }}
    />
  );
}
export function Button(props: ComponentProps<typeof EmailButton>) {
  return (
    <EmailButton
      {...props}
      style={{
        backgroundColor: styles.colors.accent,
        color: '#ffffff',
        padding: '14px 22px',
        borderRadius: 6,
        fontSize: 16,
        ...props.style,
      }}
    />
  );
}
export function Link(props: ComponentProps<typeof EmailLink>) {
  return (
    <EmailLink
      {...props}
      style={{
        color: styles.colors.accent,
        textDecoration: 'underline',
        ...props.style,
      }}
    />
  );
}
