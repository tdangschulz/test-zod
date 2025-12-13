// src/components/vehicle/EngineSensorsTable.tsx
import { useFieldArray, useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicle/vehicleUnion.schema";
import { VehicleInput } from "../InputValidation";


const emptySensor = () => ({
  id: "",
  typ: "",
  prNumber: "",
  amount: 0,
});

export function EquipmentsTable () {
  const { control } = useFormContext<VehicleFormValues>();

  const { fields: equipments, append, remove } = useFieldArray({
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
              <th align="left">Pr. Nummer</th>
              <th align="left">Anzahl</th>
              <th />
            </tr>
          </thead>

          <tbody>
            {equipments.map((row, index) => {
              return (
                <tr key={row.id}>
                  <td>
                    <VehicleInput name={`equipments.${index}.id`} />
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.typ`} />
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.prNumber`} type="text"/>
                  </td>

                  <td>
                    <VehicleInput name={`equipments.${index}.amount`} type="number" registerOptions={{valueAsNumber: true}}/>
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
