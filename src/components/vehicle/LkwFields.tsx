import { useFormContext } from "react-hook-form";
import type { Truck } from "../../model/vehicle";

export function LkwFields() {
  const { register, formState: { errors } } = useFormContext<Truck>();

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
