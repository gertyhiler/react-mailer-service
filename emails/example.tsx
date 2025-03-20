import React from "react";

import {
  ExampleMail,
  ExampleMailContent,
} from "../src/mail/emails/example/@emails";

export default function Mail() {
  return (
    <ExampleMail.Example
      title="Example letter"
      preview="Example letter"
      {...ExampleMailContent.config.example}
    />
  );
}
