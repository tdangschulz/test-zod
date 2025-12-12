import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch, useSelector } from "react-redux";
import { VehicleSchema, type Vehicle } from "../../schemas/vehicleUnion.schema";
import { selectVehicleDraft } from "../../store/vehicle/vehicleSelectors";
import { setVehicleDraft, saveVehicleSuccess } from "../../store/vehicle/vehicleSlice";
import type { AppDispatch } from "../../store/store";

export function useVehicleForm () {
  const dispatch = useDispatch<AppDispatch>();
  const draft = useSelector(selectVehicleDraft);

  const methods = useForm<Vehicle>({
    resolver: zodResolver(VehicleSchema),
    defaultValues: draft ?? {
      type: "pkw",
      motor: {
        typ: "",
        leistungKw: 150,
        hubraumCcm: 2000,
        hersteller: {
          name: "",
          land: "",
        },
        sensoren: [
          {
            id: "oil-temp",
            typ: "Temperatur",
            einheit: "°C",
            min: 0,
            max: 150,
          },
        ],
      },
      kennzeichen: "",
      sitzplaetze: 4
    } as Vehicle,
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    if (draft) {
      methods.reset(draft);
    }
  }, [draft, methods]);

  const onSubmit = methods.handleSubmit((values) => {
    console.log("submit", values);
    dispatch(saveVehicleSuccess(values));
  });

  const onSaveDraft = () => {
    const values = methods.getValues();
    dispatch(setVehicleDraft(values));
  };

  return { methods, onSubmit, onSaveDraft };
}
