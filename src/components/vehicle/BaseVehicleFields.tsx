import { useFormContext } from "react-hook-form";
import type { Vehicle } from "../../schemas/vehicleUnion.schema";

export function BaseVehicleFields() {
  const { register, formState: { errors } } = useFormContext<Vehicle>();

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
        <input {...register("motor")} />
        {errors.motor && <p>{errors.motor.message}</p>}
      </label>

      <label>
        Kennzeichen
        <input {...register("kennzeichen")} />
        {errors.kennzeichen && <p>{errors.kennzeichen.message}</p>}
      </label>
    </>
  );
}
