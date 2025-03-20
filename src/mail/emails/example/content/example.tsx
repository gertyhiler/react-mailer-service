import React from "react";
import { Typography, Section, Button } from "../../../ui";
import { z } from "zod";
import { TemplateConfig } from "../../../../types/template-config";

const Schema = z.object({
  /**
   * ID of the pass
   */
  passingId: z.string(),
  /**
   * Vehicle model
   */
  vehicleModel: z.string(),
  /**
   * Vehicle state number
   */
  vehicleStateNumber: z.string(),
  /**
   * Expiration date
   */
  expirationDate: z.string(),
  /**
   * Renewal link
   */
  renewalLink: z.string(),
});

export type Props = z.infer<typeof Schema>;

/**
 * The pass on the vehicle is invalid
 * @param props
 * @param props.companyName - Company name
 * @param props.passingId - ID of the pass
 * @param props.vehicleModel - Vehicle model
 * @param props.vehicleStateNumber - Vehicle state number
 * @param props.renewalLink - Renewal link
 */
function PassingVehicleExpires({
  passingId,
  vehicleModel,
  vehicleStateNumber,
  expirationDate,
  renewalLink,
}: Props) {
  return (
    <>
      <Section style={section}>
        <Typography.Heading style={heading}>
          The pass on the vehicle expires
        </Typography.Heading>
      </Section>
      <Section style={section}>
        <Typography>
          The expiration date of the pass № {passingId} on the vehicle{" "}
          {vehicleModel} state number {vehicleStateNumber},
          <Typography.Colorized color="warning" isUppercase>
            expires
          </Typography.Colorized>
          The expiration date of the pass:{" "}
          <Typography.Colorized color="warning">
            {expirationDate}
          </Typography.Colorized>
          .
        </Typography>
        <Typography>You can extend it in your personal account.</Typography>
      </Section>
      <Section style={section}>
        <Button href={renewalLink}>Extend</Button>
      </Section>
    </>
  );
}

const section: React.CSSProperties = {
  marginBottom: 24,
};

const heading: React.CSSProperties = {
  marginTop: 0,
  marginBottom: 0,
};

PassingVehicleExpires.config = {
  id: "passing-vehicle-expires",
  displayName: "The expiration date of the pass expires",
  description: "Notification about the expiration date of the pass",
  schema: Schema,
  example: {
    passingId: "12345",
    vehicleModel: "KamAZ",
    vehicleStateNumber: "A 123 BV 99",
    expirationDate: "15.01.2026",
    renewalLink: "https://example.com/renew",
  },
} satisfies TemplateConfig<Props>;

export default PassingVehicleExpires;
