import { Row, Column, Section } from "@react-email/components";
import React from "react";
import { Typography, Button, Link, Card, CommentBlock } from "../src/mail/ui";
import { Code } from "../src/mail/ui/code";
import { assets } from "../src/mail/config/assets.config";
import BaseTemplate from "../src/mail/templates/base";
import { LogoCaption, Contacts } from "../src/mail/sections";

export default function Components() {
  return (
    <BaseTemplate preview="UI Components Library" title="UI Components Library">
      <Section style={header}>
        <Typography.Heading style={headerText}>
          UI Components Library
        </Typography.Heading>
        <Typography style={subText}>
          UI Components Library for creating beautiful email letters
        </Typography>
      </Section>

      {/* Typography Section */}
      <Card style={sectionCard}>
        <Typography.Heading>Typography</Typography.Heading>
        <Typography style={description}>
          Component for displaying text in various styles and variants.
        </Typography>

        <Section style={exampleSection}>
          <Typography.Heading>Heading</Typography.Heading>
          <Typography.Subheading>Subheading</Typography.Subheading>
          <Typography>Regular text</Typography>

          <Row style={rowStyle}>
            <Column>
              <Typography.Colorized color="success">
                Success
              </Typography.Colorized>
            </Column>
            <Column>
              <Typography.Colorized color="alert">Alert</Typography.Colorized>
            </Column>
          </Row>

          <Row style={rowStyle}>
            <Column>
              <Typography.Colorized color="warning">
                Warning
              </Typography.Colorized>
            </Column>
            <Column>
              <Typography.Colorized color="info">Info</Typography.Colorized>
            </Column>
          </Row>

          <Typography.Colorized color="info" isUppercase>
            Uppercase Text
          </Typography.Colorized>
        </Section>

        <Section style={codeExample}>
          <Typography style={codeTitle}>Example of usage:</Typography>
          <Typography style={codeText}>
            {"<Typography.Heading>Heading</Typography.Heading>"}
          </Typography>
          <Typography style={codeText}>
            {"<Typography.Subheading>Subheading</Typography.Subheading>"}
          </Typography>
          <Typography style={codeText}>
            {
              '<Typography.Colorized color="success">Success</Typography.Colorized>'
            }
          </Typography>
        </Section>
      </Card>

      {/* Button Section */}
      <Card style={sectionCard}>
        <Typography.Heading>Button</Typography.Heading>
        <Typography style={description}>
          Buttons for actions in email letters.
        </Typography>

        <Section style={exampleSection}>
          <Row style={rowStyle}>
            <Column>
              <Button href="https://example.com" color="black">
                Black button
              </Button>
            </Column>
            <Column>
              <Button href="https://example.com" color="white">
                White button
              </Button>
            </Column>
          </Row>

          <Row style={rowStyle}>
            <Column>
              <Button href="https://example.com" size="small" color="black">
                Small black button
              </Button>
            </Column>
            <Column>
              <Button href="https://example.com" size="small" color="white">
                Small white button
              </Button>
            </Column>
          </Row>
        </Section>

        <Section style={codeExample}>
          <Typography style={codeTitle}>Example of usage:</Typography>
          <Typography style={codeText}>
            {
              '<Button href="https://example.com" color="black">Black button</Button>'
            }
          </Typography>
          <Typography style={codeText}>
            {
              '<Button href="https://example.com" size="small" color="white">Small white button</Button>'
            }
          </Typography>
        </Section>
      </Card>

      {/* Link Section */}
      <Card style={sectionCard}>
        <Typography.Heading>Link</Typography.Heading>
        <Typography style={description}>
          Links for redirecting to external resources.
        </Typography>

        <Section style={exampleSection}>
          <Link href="https://example.com">Regular link</Link>

          <Section style={{ marginTop: "20px" }}>
            <Link.WithIcon iconSrc={assets.icons.telegram} iconAlt="Icon">
              <Link href="https://example.com">Link with icon</Link>
            </Link.WithIcon>
          </Section>
        </Section>

        <Section style={codeExample}>
          <Typography style={codeTitle}>Example of usage:</Typography>
          <Typography style={codeText}>
            {'<Link href="https://example.com">Regular link</Link>'}
          </Typography>
          <Typography style={codeText}>
            {'<Link.WithIcon iconSrc="path/to/icon.png">'}
          </Typography>
          <Typography style={codeText}>
            {'  <Link href="https://example.com">Link with icon</Link>'}
          </Typography>
          <Typography style={codeText}>{"</Link.WithIcon>"}</Typography>
        </Section>
      </Card>

      {/* Card Section */}
      <Card style={sectionCard}>
        <Typography.Heading>Card</Typography.Heading>
        <Typography style={description}>
          Container for grouping content.
        </Typography>

        <Section style={exampleSection}>
          <Card style={nestedCard}>
            <Typography>This is a nested card</Typography>
            <Typography>Used to group content</Typography>
          </Card>
        </Section>

        <Section style={codeExample}>
          <Typography style={codeTitle}>Example of usage:</Typography>
          <Typography style={codeText}>{"<Card>"}</Typography>
          <Typography style={codeText}>
            {"  <Typography>Card content</Typography>"}
          </Typography>
          <Typography style={codeText}>{"</Card>"}</Typography>
        </Section>
      </Card>

      {/* Code Section */}
      <Card style={sectionCard}>
        <Typography.Heading>Code</Typography.Heading>
        <Typography style={description}>
          Component for displaying code or digital values.
        </Typography>

        <Section style={exampleSection}>
          <Code>123456</Code>
        </Section>

        <Section style={codeExample}>
          <Typography style={codeTitle}>Example of usage:</Typography>
          <Typography style={codeText}>{"<Code>123456</Code>"}</Typography>
        </Section>
      </Card>

      {/* Sections Components */}
      <Card style={sectionCard}>
        <Typography.Heading>Sections</Typography.Heading>
        <Typography style={description}>
          Ready-made sections for use in letters.
        </Typography>

        {/* LogoCaption Section */}
        <Section style={subsectionStyle}>
          <Typography.Subheading>LogoCaption</Typography.Subheading>
          <Typography style={description}>
            Section with a caption and company logo.
          </Typography>

          <Section style={exampleSection}>
            <LogoCaption />
          </Section>

          <Section style={codeExample}>
            <Typography style={codeTitle}>Example of usage:</Typography>
            <Typography style={codeText}>{"<LogoCaption />"}</Typography>
          </Section>
        </Section>

        {/* Contacts Section */}
        <Section style={subsectionStyle}>
          <Typography.Subheading>Contacts</Typography.Subheading>
          <Typography style={description}>
            Section with contact information and links.
          </Typography>

          <Section style={exampleSection}>
            <Contacts
              additionalInfo={[
                {
                  iconSrc: "telegram",
                  iconAlt: "Telegram",
                  link: "https://t.me/example",
                  text: "Telegram: @example",
                },
              ]}
            />
          </Section>

          <Section style={codeExample}>
            <Typography style={codeTitle}>Example of usage:</Typography>
            <Typography style={codeText}>{"<Contacts />"}</Typography>
            <Typography style={codeText}>
              {"// With additional information:"}
            </Typography>
            <Typography style={codeText}>{"<Contacts"}</Typography>
            <Typography style={codeText}>{"  additionalInfo={["}</Typography>
            <Typography style={codeText}>{"    {"}</Typography>
            <Typography style={codeText}>
              {'      iconSrc: "telegram",'}
            </Typography>
            <Typography style={codeText}>
              {'      iconAlt: "Telegram",'}
            </Typography>
            <Typography style={codeText}>
              {'      link: "https://t.me/example",'}
            </Typography>
            <Typography style={codeText}>
              {'      text: "Telegram: @example"'}
            </Typography>
            <Typography style={codeText}>{"    }"}</Typography>
            <Typography style={codeText}>{"  ]}"}</Typography>
            <Typography style={codeText}>{"/>"}</Typography>
          </Section>
        </Section>
      </Card>

      {/* CommentBlock Section */}
      <Card style={sectionCard}>
        <Typography.Heading>CommentBlock</Typography.Heading>
        <Typography style={description}>Comment for letter.</Typography>
        <Section style={exampleSection}>
          <CommentBlock>
            Text of comment: many text, which describes the problem in several
            lines. Explaining the reason for not accepting the application.
          </CommentBlock>
        </Section>
      </Card>
    </BaseTemplate>
  );
}

const header: React.CSSProperties = {
  textAlign: "center",
  marginBottom: "30px",
};

const headerText: React.CSSProperties = {
  fontSize: "24px",
  marginBottom: "10px",
};

const subText: React.CSSProperties = {
  color: "#666666",
};

const sectionCard: React.CSSProperties = {
  marginBottom: "30px",
  borderRadius: "8px",
  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
};

const description: React.CSSProperties = {
  marginBottom: "20px",
  color: "#666666",
};

const exampleSection: React.CSSProperties = {
  marginBottom: "20px",
  padding: "15px",
  backgroundColor: "#f9f9f9",
  borderRadius: "4px",
};

const codeExample: React.CSSProperties = {
  padding: "15px",
  backgroundColor: "#f0f0f0",
  borderRadius: "4px",
};

const codeTitle: React.CSSProperties = {
  fontWeight: "bold",
  marginBottom: "10px",
};

const codeText: React.CSSProperties = {
  fontFamily: "monospace",
  fontSize: "14px",
  color: "#333",
  marginBottom: "5px",
};

const rowStyle: React.CSSProperties = {
  marginTop: "10px",
  marginBottom: "10px",
};

const nestedCard: React.CSSProperties = {
  backgroundColor: "#ffffff",
  padding: "15px",
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: "#e0e0e0",
};

const subsectionStyle: React.CSSProperties = {
  marginBottom: "25px",
  paddingBottom: "20px",
  borderBottom: "1px solid #e0e0e0",
};
