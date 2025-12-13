import { useFormContext, useWatch } from "react-hook-form";
import { type VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import { MotorFields } from "./MotorFields";
import { VehicleInput } from "../Input";
import { EquipmentsTable } from "./EquipmentsTable";

export function BaseVehicleFields () {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<VehicleFormValues>();


  const type = useWatch({ control, name: "type" });
  const hasMotor = type !== "trailer";

  return (
    <>
      <label>
        Fahrzeugtyp
        <select {...register("type")}>
          <option value="pkw">PKW</option>
          <option value="lkw">LKW</option>
          <option value="trailer">Trailer</option>
        </select>
        {errors.type && <p>{errors.type.message as string}</p>}
      </label>

      {hasMotor && (
        <MotorFields />
      )}

      <VehicleInput
        name="licenseplate"
        label="Kennzeichen"
        type="text"
        registerOptions={{ valueAsNumber: true }}
      />

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Hersteller</legend>

        <VehicleInput
          name="manufacturer.name"
          label="Name"
        />

        <VehicleInput
          name="manufacturer.land"
          label="Land"
        />

      </fieldset>

      <EquipmentsTable />

    </>
  );
}
