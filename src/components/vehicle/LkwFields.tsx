import { VehicleInput } from "../InputValidation";

export function TruckFields () {

  return (
    <>
      <VehicleInput
        name="ladegewicht"
        label="Ladegewicht (kg)"
      />

      <VehicleInput
        name="achsen"
        label="Anzahl Achsen"
      />
    </>
  );
}
