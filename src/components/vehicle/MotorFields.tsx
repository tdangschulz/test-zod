// src/components/vehicle/MotorFields.tsx
import { useFormContext } from "react-hook-form";
import type { VehicleFormValues } from "../../schemas/vehicleUnion.schema";

export function MotorFields() {
  const { register, getFieldState, formState } =
    useFormContext<VehicleFormValues>();

  const eTyp = getFieldState("engine.typ", formState);
  const ePowerKw = getFieldState("engine.powerKw", formState);
  const eHubraum = getFieldState("engine.hubraumCcm", formState);

  const mName = getFieldState("engine.manufacturer.name", formState);
  const mLand = getFieldState("engine.manufacturer.land", formState);

  // Beispiel: Sensor Index 0
  const sId = getFieldState("engine.sensoren.0.id", formState);
  const sTyp = getFieldState("engine.sensoren.0.typ", formState);
  const sEinheit = getFieldState("engine.sensoren.0.einheit", formState);
  const sMin = getFieldState("engine.sensoren.0.min", formState);
  const sMax = getFieldState("engine.sensoren.0.max", formState);

  return (
    <fieldset style={{ border: "1px solid #ccc", padding: 8, marginTop: 8 }}>
      <legend>Motor</legend>

      <label>
        Motortyp
        <input {...register("engine.typ")} />
        {eTyp.error && <p>{eTyp.error.message}</p>}
      </label>

      <label>
        Leistung (kW)
        <input
          type="number"
          {...register("engine.powerKw", { valueAsNumber: true })}
        />
        {ePowerKw.error && <p>{ePowerKw.error.message}</p>}
      </label>

      <label>
        Hubraum (ccm)
        <input
          type="number"
          {...register("engine.hubraumCcm", { valueAsNumber: true })}
        />
        {eHubraum.error && <p>{eHubraum.error.message}</p>}
      </label>

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Hersteller</legend>

        <label>
          Name
          <input {...register("engine.manufacturer.name")} />
          {mName.error && <p>{mName.error.message}</p>}
        </label>

        <label>
          Land
          <input {...register("engine.manufacturer.land")} />
          {mLand.error && <p>{mLand.error.message}</p>}
        </label>
      </fieldset>

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Sensor (Index 0, als Beispiel)</legend>

        <label>
          Sensor-ID
          <input {...register("engine.sensoren.0.id")} />
          {sId.error && <p>{sId.error.message}</p>}
        </label>

        <label>
          Typ
          <input {...register("engine.sensoren.0.typ")} />
          {sTyp.error && <p>{sTyp.error.message}</p>}
        </label>

        <label>
          Einheit
          <input {...register("engine.sensoren.0.einheit")} />
          {sEinheit.error && <p>{sEinheit.error.message}</p>}
        </label>

        <label>
          Min
          <input
            type="number"
            {...register("engine.sensoren.0.min", { valueAsNumber: true })}
          />
          {sMin.error && <p>{sMin.error.message}</p>}
        </label>

        <label>
          Max
          <input
            type="number"
            {...register("engine.sensoren.0.max", { valueAsNumber: true })}
          />
          {sMax.error && <p>{sMax.error.message}</p>}
        </label>
      </fieldset>
    </fieldset>
  );
}
