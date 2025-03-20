import React from "react";

import BaseTemplate from "../../templates/base";
import { Section } from "../../ui";
import { Contacts } from "../../sections";

import {
  TemplateAndContentProps,
  TemplateCategoryConfig,
} from "../../../types/template-config";

import { ExampleProps, ExampleContent } from "./content";
import { SpecificComponent } from "./components";
function Example({
  children,
  title,
  preview,
}: React.ComponentProps<typeof BaseTemplate>) {
  return (
    <BaseTemplate title={title} preview={preview}>
      <Section>{children}</Section>
      {/* any section specific to the example */}
      <Section>
        <Contacts />
      </Section>
      <SpecificComponent />
    </BaseTemplate>
  );
}

const ExampleTemplate = (props: TemplateAndContentProps<ExampleProps>) => {
  return (
    <Example title={props.title} preview={props.preview}>
      <ExampleContent {...props} />
    </Example>
  );
};

Example.Example = ExampleTemplate;

Example.config = {
  id: "example",
  displayName: "Example",
  templates: {
    [ExampleContent.config.id]: {
      ...ExampleContent.config,
      component: ExampleTemplate,
    },
  },
} satisfies TemplateCategoryConfig;

export default Example;
