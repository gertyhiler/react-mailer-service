import { Button as ButtonComponent } from "@react-email/components";
import React from "react";
import styleConfig from "../config/style.config";

interface ButtonProps {
  children: React.ReactNode;
  href: string;
  style?: React.CSSProperties;
  size?: "small" | "medium";
  color?: "white" | "black";
}

function Button({
  children,
  href,
  style,
  size = "medium",
  color = "black",
}: ButtonProps) {
  const buttonStyle = {
    ...button,
    ...buttonSize[size],
    ...buttonColor[color],
    ...style,
  };
  return (
    <ButtonComponent style={buttonStyle} href={href}>
      {children}
    </ButtonComponent>
  );
}

const button = {
  backgroundColor: styleConfig.colors.black,
  color: styleConfig.colors.white,
  fontSize: "14px",
  fontWeight: "500",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "block",
  padding: "15px",
};

const buttonSize = {
  small: {
    padding: "10px",
  },
  medium: {
    padding: "15px",
  },
};

const buttonColor = {
  white: {
    borderStyle: "solid",
    borderColor: styleConfig.stroke.lightGray,
    borderWidth: "1px",
    backgroundColor: styleConfig.colors.white,
    color: styleConfig.colors.black,
  },
  black: {
    backgroundColor: styleConfig.colors.black,
    color: styleConfig.colors.white,
  },
};

export default Button;
