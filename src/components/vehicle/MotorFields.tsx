// src/components/vehicle/MotorFields.tsx
import { useFormContext } from "react-hook-form";
import type { Vehicle } from "../../model/vehicle";

export function MotorFields() {
  const {
    register,
    formState: { errors },
  } = useFormContext<Vehicle>();

  const motorErrors = errors.motor ?? {};
  const sensorErrors = (motorErrors.sensoren ?? []) as any[];

  return (
    <fieldset style={{ border: "1px solid #ccc", padding: 8, marginTop: 8 }}>
      <legend>Motor</legend>

      <label>
        Motortyp
        <input {...register("motor.typ")} />
        {motorErrors.typ && <p>{motorErrors.typ.message as string}</p>}
      </label>

      <label>
        Leistung (kW)
        <input
          type="number"
          {...register("motor.leistungKw", { valueAsNumber: true })}
        />
        {motorErrors.leistungKw && (
          <p>{motorErrors.leistungKw.message as string}</p>
        )}
      </label>

      <label>
        Hubraum (ccm)
        <input
          type="number"
          {...register("motor.hubraumCcm", { valueAsNumber: true })}
        />
        {motorErrors.hubraumCcm && (
          <p>{motorErrors.hubraumCcm.message as string}</p>
        )}
      </label>

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Hersteller</legend>

        <label>
          Name
          <input {...register("motor.hersteller.name")} />
          {motorErrors.hersteller?.name && (
            <p>{motorErrors.hersteller.name.message as string}</p>
          )}
        </label>

        <label>
          Land
          <input {...register("motor.hersteller.land")} />
          {motorErrors.hersteller?.land && (
            <p>{motorErrors.hersteller.land.message as string}</p>
          )}
        </label>
      </fieldset>

      <fieldset style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}>
        <legend>Sensor (Index 0, als Beispiel)</legend>

        <label>
          Sensor-ID
          <input {...register("motor.sensoren.0.id")} />
          {sensorErrors[0]?.id && <p>{sensorErrors[0].id.message as string}</p>}
        </label>

        <label>
          Typ
          <input {...register("motor.sensoren.0.typ")} />
          {sensorErrors[0]?.typ && (
            <p>{sensorErrors[0].typ.message as string}</p>
          )}
        </label>

        <label>
          Einheit
          <input {...register("motor.sensoren.0.einheit")} />
          {sensorErrors[0]?.einheit && (
            <p>{sensorErrors[0].einheit.message as string}</p>
          )}
        </label>

        <label>
          Min
          <input
            type="number"
            {...register("motor.sensoren.0.min", { valueAsNumber: true })}
          />
          {sensorErrors[0]?.min && (
            <p>{sensorErrors[0].min.message as string}</p>
          )}
        </label>

        <label>
          Max
          <input
            type="number"
            {...register("motor.sensoren.0.max", { valueAsNumber: true })}
          />
          {sensorErrors[0]?.max && (
            <p>{sensorErrors[0].max.message as string}</p>
          )}
        </label>
      </fieldset>
    </fieldset>
  );
}
