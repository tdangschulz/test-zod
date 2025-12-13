import { useFormContext, useWatch } from "react-hook-form";
import { type VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import { MotorFields } from "./MotorFields";
import { VehicleInput } from "../Input";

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
    </>
  );
}
