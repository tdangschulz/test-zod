import { VehicleInput } from "../Input";
import { EngineSensorsTable } from "./EngineSensorsTable";


export function MotorFields() {


  return (
    <fieldset style={{ border: "1px solid #ccc", padding: 8, marginTop: 8 }}>
      <legend>Motor</legend>

      <VehicleInput
        name="engine.typ"
        label="Motortyp"
      />

      <VehicleInput
        name="engine.powerKw"
        label="Leistung (kW)"
        type="number"
        registerOptions={{ valueAsNumber: true }}
      />

      <VehicleInput
        name="engine.hubraumCcm"
        label="Hubraum (ccm)"
        type="number"
        registerOptions={{ valueAsNumber: true }}
      />

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Hersteller</legend>

        <VehicleInput
          name="engine.manufacturer.name"
          label="Name"
        />

        <VehicleInput
          name="engine.manufacturer.land"
          label="Land"
        />
      </fieldset>

     <EngineSensorsTable />
    </fieldset>
  );
}
