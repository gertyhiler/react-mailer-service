import {
  Html,
  Head,
  Preview,
  Body,
  Font,
  Column,
  Row,
} from "@react-email/components";
import React from "react";
import styleConfig from "../config/style.config";
import { Typography, Section, Img, Container, Link } from "../ui";
import { assets } from "../config/assets.config";

interface BaseTemplateProps {
  children: React.ReactNode;
  preview: string;
  title: string;
  heroSectionConfig?: {
    isVisible?: boolean;
    title?: string;
  };
}

const DEFAULT_HERO_SECTION = {
  isVisible: true,
  title: "Notification",
};

function BaseTemplate({
  children,
  preview,
  title,
  heroSectionConfig = {
    ...DEFAULT_HERO_SECTION,
  },
}: BaseTemplateProps) {
  return (
    <Html>
      <Head>
        <title>{title}</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
            format: "woff2",
          }}
          fontWeight={400}
          fontStyle="normal"
        />
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOlCnqEu92Fr1MmWUlfBBc4AMP6lQ.woff2",
            format: "woff2",
          }}
          fontWeight={700}
          fontStyle="normal"
        />
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Arial"
          webFont={{
            url: "https://fonts.gstatic.com/s/roboto/v27/KFOlCnqEu92Fr1MmEU9fBBc4AMP6lQ.woff2",
            format: "woff2",
          }}
          fontWeight={500}
          fontStyle="normal"
        />
      </Head>
      <Preview>{preview}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Section>
            <Img src={assets.images.logo} width={"100%"} alt="Logo" />
          </Section>
          {heroSectionConfig.isVisible && (
            <Section style={heroSection.container}>
              <Typography style={heroSection.text}>
                {heroSectionConfig.title}
              </Typography>
            </Section>
          )}
          <Section style={content}>
            {children}
            <Section style={{ marginTop: "32px", textAlign: "center" }}>
              <Img src={assets.images.logoGray} height={32} alt="Logo" />
            </Section>
          </Section>
          <Section style={footer.container}>
            <Row>
              <Column style={footer.leftColumn}>
                <Section style={footer.logoContainer}>
                  <Img src={assets.images.logoWhite} height={18} alt="Logo" />
                </Section>
                <Link href="https://example.com" style={footer.link}>
                  Official website
                </Link>
              </Column>
              <Column>
                <Section>
                  <Img height={70} src={assets.images.logoGray} alt="Logo" />
                </Section>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body: React.CSSProperties = {
  backgroundColor: styleConfig.colors.white,
  fontFamily: "Roboto, Arial, sans-serif",
  fontSize: "16px",
  lineHeight: "1.5",
  color: styleConfig.colors.black,
};

const container: React.CSSProperties = {
  backgroundColor: "#ffffff",
  margin: "0 auto",
  marginBottom: "64px",
  maxWidth: "600px",
};

const heroSection: Record<string, React.CSSProperties> = {
  container: {
    padding: "0 24px",
    backgroundColor: styleConfig.colors.black,
  },
  text: {
    color: styleConfig.colors.white,
    margin: 0,
  },
};

const content: React.CSSProperties = {
  padding: "36px 24px",
  backgroundColor: styleConfig.colors.gray,
};

const footer: Record<string, React.CSSProperties> = {
  container: {
    backgroundColor: styleConfig.colors.black,
    padding: "32px 24px",
  },
  leftColumn: {
    width: "50%",
    verticalAlign: "middle",
  },
  logoContainer: {
    marginBottom: "10px",
  },
  link: {
    color: styleConfig.colors.white,
    textDecoration: "none",
  },
};

export default BaseTemplate;
