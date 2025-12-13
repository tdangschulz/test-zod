import { VehicleInput } from "../Input";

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
