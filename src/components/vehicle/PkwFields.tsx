import { useFormContext } from "react-hook-form";
import type { Car } from "../../model/vehicle";

export function PkwFields() {
  const { register, formState: { errors } } = useFormContext<Car>();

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
