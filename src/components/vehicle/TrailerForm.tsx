import { useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicleUnion.schema";

export function TrailerFields() {
  const { register, getFieldState, formState } =
    useFormContext<VehicleFormValues>();

  const weight = getFieldState("zulGesamtgewichtKg", formState);

  return (
    <label>
      Zulässiges Gesamtgewicht (kg)
      <input
        type="number"
        {...register("zulGesamtgewichtKg", { valueAsNumber: true })}
      />
      {weight.error && <p>{weight.error.message}</p>}
    </label>
  );
}
