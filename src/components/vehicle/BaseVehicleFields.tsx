import { useFormContext, useWatch } from "react-hook-form";
import { type VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import { MotorFields } from "./MotorFields";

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
        <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
          <legend>Motor</legend>
          <MotorFields />
          {/* bei nested errors lieber direkt im MotorFields anzeigen */}
        </fieldset>
      )}

      <label>
        Kennzeichen
        <input {...register("licenseplate")} />
        {errors.licenseplate && <p>{errors.licenseplate.message as string}</p>}
      </label>
    </>
  );
}
