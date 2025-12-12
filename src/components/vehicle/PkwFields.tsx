import { useFormContext } from "react-hook-form";
import type { VehiclePkw } from "../../schemas/vehicleUnion.schema";

export function PkwFields() {
  const { register, formState: { errors } } = useFormContext<VehiclePkw>();

  return (
    <>
      <label>
        Sitzplätze
        <input type="number" {...register("sitzplaetze", { valueAsNumber: true })} />
        {errors.sitzplaetze && <p>{errors.sitzplaetze.message}</p>}
      </label>
    </>
  );
}
