// src/components/vehicle/EngineSensorsTable.tsx
import { useFieldArray, useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicleUnion.schema";


const emptySensor = () => ({
  id: "",
  typ: "",
  einheit: "",
  min: 0,
  max: 0,
});

export function EngineSensorsTable() {
  const { control, register, getFieldState, formState } = useFormContext<VehicleFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "engine.sensoren",
  });

  return (
    <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
      <legend>Sensoren</legend>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th align="left">ID</th>
            <th align="left">Typ</th>
            <th align="left">Einheit</th>
            <th align="left">Min</th>
            <th align="left">Max</th>
            <th />
          </tr>
        </thead>

        <tbody>
          {fields.map((row, index) => {
            // Helper für FieldState ohne union-errors
            const fs = (name: string) => getFieldState(name as any, formState);

            const idState = fs(`engine.sensoren.${index}.id`);
            const typState = fs(`engine.sensoren.${index}.typ`);
            const einheitState = fs(`engine.sensoren.${index}.einheit`);
            const minState = fs(`engine.sensoren.${index}.min`);
            const maxState = fs(`engine.sensoren.${index}.max`);

            return (
              <tr key={row.id}>
                <td>
                  <input
                    {...register(`engine.sensoren.${index}.id` as any)}
                    style={{ width: "100%" }}
                  />
                  {idState.error && <p>{idState.error.message}</p>}
                </td>

                <td>
                  <input
                    {...register(`engine.sensoren.${index}.typ` as any)}
                    style={{ width: "100%" }}
                  />
                  {typState.error && <p>{typState.error.message}</p>}
                </td>

                <td>
                  <input
                    {...register(`engine.sensoren.${index}.einheit` as any)}
                    style={{ width: "100%" }}
                  />
                  {einheitState.error && <p>{einheitState.error.message}</p>}
                </td>

                <td>
                  <input
                    type="number"
                    {...register(`engine.sensoren.${index}.min` as any, {
                      valueAsNumber: true,
                    })}
                    style={{ width: 90 }}
                  />
                  {minState.error && <p>{minState.error.message}</p>}
                </td>

                <td>
                  <input
                    type="number"
                    {...register(`engine.sensoren.${index}.max` as any, {
                      valueAsNumber: true,
                    })}
                    style={{ width: 90 }}
                  />
                  {maxState.error && <p>{maxState.error.message}</p>}
                </td>

                <td>
                  <button type="button" onClick={() => remove(index)}>
                    Entfernen
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <button type="button" onClick={() => append(emptySensor() as any)}>
        Sensor hinzufügen
      </button>
    </fieldset>
  );
}
