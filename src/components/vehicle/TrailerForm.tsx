import { VehicleInput } from "../Input";

export function TrailerFields () {

  return (

    <VehicleInput
      name="zulGesamtgewichtKg"
      label="Hubraum (ccm)"
      type="number"
      registerOptions={{ valueAsNumber: true }}
    />
  );
}
