import React from "react";
import Card from "./card";
import Typography from "./typography";

interface CommentBlockProps {
  children: React.ReactNode;
}

const CommentBlock = ({ children }: CommentBlockProps) => {
  return (
    <Card>
      <Typography weight="semibold" style={text}>
        {children}
      </Typography>
    </Card>
  );
};

const text: React.CSSProperties = {
  margin: "0",
};

export default CommentBlock;
