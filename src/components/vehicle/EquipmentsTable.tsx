// src/components/vehicle/EngineSensorsTable.tsx
import { useFieldArray, useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import { VehicleInput } from "../Input";


const emptySensor = () => ({
  id: "",
  typ: "",
  einheit: "",
  min: 0,
  max: 0,
});

export function EquipmentsTable () {
  const { control } = useFormContext<VehicleFormValues>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "equipments",
  });

  return (
    <>
      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Ausstattung</legend>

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
              return (
                <tr key={row.id}>
                  <td>
                    <VehicleInput name={`equipments.${index}.id`} />
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.typ`} />
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.einheit`} type="number"/>
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.min`} type="number"/>
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.max`} type="number"/>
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


      </fieldset>
      <button type="button" onClick={() => append(emptySensor() as any)}>
        Ausstattung hinzufügen
      </button>
    </>
  );
}
