import { VehicleInput } from "../InputValidation";

export function TrailerFields () {

  return (

    <VehicleInput
      name="zulGesamtgewichtKg"
      label="Zulässiges Gesamtgewicht (kg)"
      type="number"
      registerOptions={{ valueAsNumber: true }}
    />
  );
}
