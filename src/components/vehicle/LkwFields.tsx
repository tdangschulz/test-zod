import { useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicleUnion.schema";

export function TruckFields() {
  const { register, getFieldState, formState } = useFormContext<VehicleFormValues>();

  const ladegewichtState = getFieldState("ladegewicht", formState);
  const achsenState = getFieldState("achsen", formState);

  return (
    <>
      <label>
        Ladegewicht (kg)
        <input type="number" {...register("ladegewicht", { valueAsNumber: true })} />
        {ladegewichtState.error && <p>{ladegewichtState.error.message}</p>}
      </label>

      <label>
        Achsen
        <input type="number" {...register("achsen", { valueAsNumber: true })} />
        {achsenState.error && <p>{achsenState.error.message}</p>}
      </label>
    </>
  );
}
