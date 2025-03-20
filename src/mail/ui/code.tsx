import React from "react";
import Card from "./card";
import Typography from "./typography";
import styleConfig from "../config/style.config";

/**
 * A component that displays a code block.
 * @param children - The content to display inside the code block.
 * @param style - The style to apply to the code block.
 * @returns A React component that displays a code block.
 */
function Code({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  const codeStyle = {
    ...code,
    ...style,
  };
  return (
    <Card style={wrapper}>
      <Typography.Code style={codeStyle}>{children}</Typography.Code>
    </Card>
  );
}

const wrapper: React.CSSProperties = {
  borderWidth: "1px",
  borderStyle: "solid",
  borderColor: styleConfig.stroke.lightGray,
};

const code: React.CSSProperties = {
  margin: "0 auto",
};

export { Code };
