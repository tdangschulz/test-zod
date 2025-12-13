import { VehicleInput } from "../Input";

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
