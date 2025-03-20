import { Text, Heading } from "@react-email/components";
import React from "react";
import styleConfig from "../config/style.config";

type TColor = "alert" | "success" | "warning" | "info";
type TWeight = "normal" | "semibold" | "bold";
type TAlign = "left" | "center" | "right";
type TVariant = "typography" | "heading" | "subheading" | "code" | "colorized";

interface TypographyProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  /**
   * The variant of the typography.
   * @default "typography"
   */
  variant?: TVariant;
  /**
   * The weight of the typography.
   * @param normal - 400
   * @param semibold - 500
   * @param bold - 700
   * @default "normal"
   */
  weight?: TWeight;
  /**
   * The alignment of the typography.
   * @default "left"
   */
  align?: TAlign;
  /**
   * The color of the typography.
   * @default "black"
   */
  color?: TColor;
}

function Typography({
  children,
  style,
  variant = "typography",
  weight = "normal",
  align = "left",
  color,
}: TypographyProps) {
  const typographyStyle: React.CSSProperties = {
    ...variantStyles[variant],
    ...weightStyles[weight],
    ...alignStyles[align],
    ...(color ? colorStyles[color] : {}),
    ...style,
  };
  return <Text style={typographyStyle}>{children}</Text>;
}

Typography.Heading = ({
  children,
  style,
  align = "left",
  weight = "bold",
}: Omit<TypographyProps, "variant">) => {
  const headingStyle: React.CSSProperties = {
    ...heading,
    ...alignStyles[align],
    ...weightStyles[weight],
    ...style,
  };
  return <Heading style={headingStyle}>{children}</Heading>;
};

Typography.Subheading = ({
  children,
  style,
  align = "left",
  weight = "semibold",
}: Omit<TypographyProps, "variant">) => {
  const subheadingStyle: React.CSSProperties = {
    ...subheading,
    ...alignStyles[align],
    ...weightStyles[weight],
    ...style,
  };
  return <Text style={subheadingStyle}>{children}</Text>;
};

Typography.Code = ({
  children,
  style,
  weight = "bold",
  align = "center",
}: Omit<TypographyProps, "variant">) => {
  const codeStyle: React.CSSProperties = {
    ...code,
    ...weightStyles[weight],
    ...alignStyles[align],
    ...style,
  };
  return <Text style={codeStyle}>{children}</Text>;
};

Typography.Colorized = ({
  children,
  style,
  color = "success",
  weight = "semibold",
  align = "left",
  isUppercase = false,
}: Omit<TypographyProps, "variant" | "color"> & {
  color: TColor;
  isUppercase?: boolean;
}) => {
  const colorizedStyle: React.CSSProperties = {
    ...colorized,
    ...colorStyles[color],
    ...weightStyles[weight],
    ...alignStyles[align],
    ...(isUppercase ? { textTransform: "uppercase" } : {}),
    ...style,
  };
  return <span style={colorizedStyle}>{children}</span>;
};
export default Typography;

const typography: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "20px",
  color: styleConfig.colors.black,
};

const heading: React.CSSProperties = {
  fontSize: "18px",
  lineHeight: "24px",
  color: styleConfig.colors.black,
};

const subheading: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "20px",
  color: styleConfig.colors.black,
};

const code: React.CSSProperties = {
  fontSize: "36px",
  lineHeight: "42px",
  letterSpacing: "10px",
  color: styleConfig.colors.black,
};

const colorized: React.CSSProperties = {
  fontSize: "16px",
  lineHeight: "20px",
  fontWeight: "600",
  fontFamily: "TTDogma-Medium, sans-serif",
};

const variantStyles: Record<TVariant, React.CSSProperties> = {
  typography: typography,
  heading: heading,
  subheading: subheading,
  code: code,
  colorized: colorized,
};

const weightStyles: Record<TWeight, React.CSSProperties> = {
  normal: {
    fontWeight: "400",
    fontFamily: "TTDogma-Normal, sans-serif",
  },
  semibold: {
    fontWeight: "500",
    fontFamily: "TTDogma-Medium, sans-serif",
  },
  bold: {
    fontWeight: "700",
    fontFamily: "TTDogma-Bold, sans-serif",
  },
};

const alignStyles: Record<TAlign, React.CSSProperties> = {
  left: {
    textAlign: "left",
  },
  center: {
    textAlign: "center",
  },
  right: {
    textAlign: "right",
  },
};

const colorStyles: Record<TColor, React.CSSProperties> = {
  alert: {
    color: styleConfig.colors.red,
  },
  success: {
    color: styleConfig.colors.green,
  },
  warning: {
    color: styleConfig.colors.yellow,
  },
  info: {
    color: styleConfig.colors.blue,
  },
};
