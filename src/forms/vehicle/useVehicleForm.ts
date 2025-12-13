import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { VehicleSchema, type VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import type { AppDispatch } from "../../store/store";
import { selectSavedVehicle } from "../../store/vehicle/vehicleSelectors";
import { saveVehicleSuccess } from "../../store/vehicle/vehicleSlice";


export function useVehicleForm() {
  const dispatch = useDispatch<AppDispatch>();
  const currentVehicle = useSelector(selectSavedVehicle) as VehicleFormValues | null;
  

  const methods = useForm<VehicleFormValues>({
    resolver: zodResolver(VehicleSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    shouldUnregister: true,
  });

  const lastAppliedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!currentVehicle) return;

    // Optional: wenn Nutzer gerade tippt, nicht resetten
    if (methods.formState.isDirty) return;

    // Nur resetten, wenn Inhalt sich wirklich geändert hat
    const sig = JSON.stringify(currentVehicle);
    if (lastAppliedRef.current === sig) return;

    methods.reset(currentVehicle);
    lastAppliedRef.current = sig;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentVehicle]);

  const onSubmit = methods.handleSubmit(
    (values) => dispatch(saveVehicleSuccess(values)),
    (errors) => {
      console.log("❌ submit blocked by validation", errors);
      console.log("values", methods.getValues());
    }
  );

  return { methods, onSubmit, ready: !!currentVehicle };
}