import { FormProvider } from "react-hook-form";
import { useVehicleForm } from "../../forms/vehicle/useVehicleForm";
import { BaseVehicleFields } from "./BaseVehicleFields";
import { LkwFields } from "./LkwFields";
import { PkwFields } from "./PkwFields";

export function VehicleForm() {
  const { methods, onSubmit, onSaveDraft } = useVehicleForm();
  const type = methods.watch("type");

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 400 }}>
        <h1>Fahrzeug erfassen</h1>

        <BaseVehicleFields />

        {type === "lkw" && <LkwFields />}
        {type === "pkw" && <PkwFields />}

        <button type="button" onClick={onSaveDraft}>
          Entwurf speichern
        </button>
        <button type="submit">
          Speichern
        </button>
      </form>
    </FormProvider>
  );
}
