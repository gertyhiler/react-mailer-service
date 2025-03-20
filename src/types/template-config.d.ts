import { z } from "zod";
import React from "react";
import BaseTemplate from "../mail/templates/base";

/**
 * The configuration for a template
 */
export type TemplateConfig<T> = {
  id: string;
  displayName: string;
  description: string;
  schema: z.ZodType<T>;
  example: T;
};

/**
 * The configuration for a category of templates
 */
export type TemplateCategoryConfig = {
  id: string;
  displayName: string;
  templates: Record<string, TemplateConfigWithComponent<any>>;
};

/**
 * The configuration for a template with a component
 */
export type TemplateConfigWithComponent<T> = TemplateConfig<T> & {
  component: React.ComponentType<TemplateAndContentProps<T>>;
};

/**
 * The props for a template and content
 */
export type TemplateAndContentProps<T> = Omit<
  React.ComponentProps<typeof BaseTemplate>,
  "children"
> &
  T;

/**
 * Utility for getting the type of props for a specific template by its ID
 */
export type TemplatePropsOf<
  TCategory extends TemplateCategoryConfig,
  TTemplateId extends keyof TCategory["templates"],
> =
  TCategory["templates"][TTemplateId] extends TemplateConfigWithComponent<
    infer P
  >
    ? P
    : never;
