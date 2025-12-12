import { useFormContext } from "react-hook-form";
import type { VehicleLkw } from "../../schemas/vehicleUnion.schema";

export function LkwFields() {
  const { register, formState: { errors } } = useFormContext<VehicleLkw>();

  return (
    <>
      <label>
        Ladegewicht (kg)
        <input type="number" {...register("ladegewicht", { valueAsNumber: true })} />
        {errors.ladegewicht && <p>{errors.ladegewicht.message}</p>}
      </label>

      <label>
        Achsen
        <input type="number" {...register("achsen", { valueAsNumber: true })} />
        {errors.achsen && <p>{errors.achsen.message}</p>}
      </label>
    </>
  );
}
