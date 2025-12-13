import { FormProvider } from "react-hook-form";
import { useEntityValidationForm } from "../../forms/useEntityValidationForm";
import { BaseVehicleFields } from "./BaseVehicleFields";
import { TruckFields } from "./LkwFields";
import { PkwFields } from "./PkwFields";
import { TrailerFields } from "./TrailerForm";
import type { AppDispatch } from "../../store/store";
import { useDispatch } from "react-redux";
import { saveVehicleSuccess } from "../../store/vehicle/vehicleSlice";
import { selectSavedVehicle } from "../../store/vehicle/vehicleSelectors";
import { VehicleSchema } from "../../schemas/vehicle/vehicleUnion.schema";

export function VehicleForm () {

  const dispatch = useDispatch<AppDispatch>();

  const { methods, onSubmit } = useEntityValidationForm({
    handleSubmit: (vehicle) => dispatch(saveVehicleSuccess(vehicle)),
    entitySelector: selectSavedVehicle,
    schema: VehicleSchema,
    onErrorSubmit (errors, data) {
      console.error("Fehler beim Speichern des Fahrzeugs:", errors, data);
    },
  });
  const type = methods.watch("type");

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 400, width: 400 }}>
        <h1>Fahrzeug erfassen</h1>

        <BaseVehicleFields />

        {type === "lkw" && <TruckFields />}
        {type === "pkw" && <PkwFields />}
        {type === "trailer" && <TrailerFields />}

        <button type="submit">
          Speichern
        </button>
      </form>
    </FormProvider>
  );
}
