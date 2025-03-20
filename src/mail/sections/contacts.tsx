import React from "react";
import { Typography, Section, Button, Link, Card } from "../ui";
import { assets } from "../config/assets.config";

interface ContactsProps {
  additionalInfo?: {
    /**
     * The source of the icon.
     */
    iconSrc: keyof typeof assets.icons;
    /**
     * The alternative text of the icon.
     */
    iconAlt: string;
    /**
     * The width of the icon (optional, default is 19).
     */
    iconWidth?: number;
    /**
     * The height of the icon (optional, default is 19).
     */
    iconHeight?: number;
    /**
     * The link to the information.
     */
    link: string;
    /**
     * The text to display in the information.
     */
    text: string;
  }[];
}

/**
 * A component that displays a card with contacts information.
 * @param additionalInfo - Additional information to display in the card.
 * @param additionalInfo.iconSrc - The source of the icon.
 * @param additionalInfo.iconAlt - The alternative text of the icon.
 * @param additionalInfo.iconWidth - The width of the icon (optional, default is 19).
 * @param additionalInfo.iconHeight - The height of the icon (optional, default is 19).
 * @param additionalInfo.link - The link to the information.
 * @param additionalInfo.text - The text to display in the information.
 * @returns A React component that displays a card with contacts information.
 */
function Contacts({ additionalInfo }: ContactsProps) {
  return (
    <Card style={cardStyle}>
      <Typography.Subheading style={subheading}>
        If you have any questions, contact us:
      </Typography.Subheading>

      <Section style={sectionStyle}>
        <Link.WithIcon
          iconSrc={assets.icons.phone}
          iconAlt="phone"
          iconWidth={19}
          iconHeight={19}
        >
          <Link href="tel:+11234567890">Support phone: +1 (123) 456-7890</Link>
        </Link.WithIcon>

        <Link.WithIcon
          iconSrc={assets.icons.email}
          iconAlt="email"
          iconWidth={19}
          iconHeight={19}
        >
          <Link href="mailto:support@example.com">
            Email: support@example.com
          </Link>
        </Link.WithIcon>

        {additionalInfo?.map((info, i) => (
          <Link.WithIcon
            key={i}
            iconSrc={assets.icons[info.iconSrc]}
            iconAlt={info.iconAlt}
            iconWidth={info.iconWidth ?? 19}
            iconHeight={info.iconHeight ?? 19}
          >
            <Link href={info.link}>{info.text}</Link>
          </Link.WithIcon>
        ))}

        <Link.WithIcon
          iconSrc={assets.icons.website}
          iconAlt="website"
          iconWidth={22}
          iconHeight={22}
        >
          <Typography style={typographyStyle}>Our website:</Typography>
        </Link.WithIcon>

        <Section>
          <Button href="https://example.com" size="small" color="white">
            Visit the website
          </Button>
        </Section>
      </Section>
    </Card>
  );
}

const cardStyle: React.CSSProperties = {
  marginBottom: 16,
};

const sectionStyle: React.CSSProperties = {
  paddingLeft: 12,
  paddingRight: 12,
};

const typographyStyle: React.CSSProperties = {
  margin: 0,
};

const subheading: React.CSSProperties = {
  marginTop: 0,
};

export default Contacts;
