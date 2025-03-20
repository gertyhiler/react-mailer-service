import React from "react";
import {
  Link as LinkComponent,
  Section,
  Row,
  Column,
  Img,
} from "@react-email/components";
import styleConfig from "../config/style.config";
interface LinkProps {
  children: React.ReactNode;
  href: string;
  style?: React.CSSProperties;
}
function Link({ children, href, style }: LinkProps) {
  const linkStyle = {
    ...link,
    ...style,
  };

  return (
    <LinkComponent style={linkStyle} href={href}>
      {children}
    </LinkComponent>
  );
}

Link.WithIcon = ({
  children,
  iconSrc,
  iconAlt = "icon",
  iconWidth = 19,
  iconHeight = 19,
  rowStyle,
  iconColumnStyle,
  contentColumnStyle,
  sectionStyle,
}: {
  children: React.ReactNode;
  iconSrc: string;
  iconAlt?: string;
  iconWidth?: number;
  iconHeight?: number;
  rowStyle?: React.CSSProperties;
  iconColumnStyle?: React.CSSProperties;
  contentColumnStyle?: React.CSSProperties;
  sectionStyle?: React.CSSProperties;
  linkStyle?: React.CSSProperties;
}) => {
  return (
    <Row style={{ ...defaultRowStyle, ...rowStyle }}>
      <Column style={{ ...defaultIconColumnStyle, ...iconColumnStyle }}>
        <Section style={sectionStyle}>
          <Img
            src={iconSrc}
            alt={iconAlt}
            width={iconWidth}
            height={iconHeight}
          />
        </Section>
      </Column>
      <Column style={contentColumnStyle}>{children}</Column>
    </Row>
  );
};

const defaultRowStyle = { marginBottom: 16 };
const defaultIconColumnStyle = { width: 32, height: 19 };

const link: React.CSSProperties = {
  color: styleConfig.colors.black,
  textDecoration: "none",
  display: "inline-block",
  fontSize: "16px",
  fontWeight: "400",
  fontFamily: "TTDogma-Normal, sans-serif",
  lineHeight: "20px",
  textAlign: "left",
};
export default Link;
