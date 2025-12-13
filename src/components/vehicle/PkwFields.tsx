import { VehicleInput } from "../InputValidation";

export function PkwFields () {

  return (
    <>
      <VehicleInput
        name="seats"
        label="Anzahlsitze"
        type="number"
        registerOptions={{ valueAsNumber: true }}
      />
    </>
  );
}
