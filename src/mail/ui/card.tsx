import React from "react";
import styleConfig from "../config/style.config";
import { Section } from "@react-email/components";

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

function Card({ children, style }: CardProps) {
  const cardStyle = {
    ...card,
    ...style,
  };
  return <Section style={cardStyle}>{children}</Section>;
}

const card = {
  padding: 24,
  backgroundColor: styleConfig.colors.white,
};

export default Card;
