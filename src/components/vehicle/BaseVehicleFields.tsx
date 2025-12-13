import { useFormContext } from "react-hook-form";
import { MotorFields } from "./MotorFields";
import type { IVehicle } from "../../model/vehicle";

export function BaseVehicleFields() {
  const { register, formState: { errors } } = useFormContext<IVehicle>();

  return (
    <>
      <label>
        Fahrzeugtyp
        <select {...register("type")}>
          <option value="pkw">PKW</option>
          <option value="lkw">LKW</option>
        </select>
        {errors.type && <p>{errors.type.message}</p>}
      </label>

      <label>
        Motor
        <MotorFields />
        {errors.engine && <p>{errors.engine.message}</p>}
      </label>

      <label>
        Kennzeichen
        <input {...register("licenseplate")} />
        {errors.licenseplate && <p>{errors.licenseplate.message}</p>}
      </label>
    </>
  );
}
