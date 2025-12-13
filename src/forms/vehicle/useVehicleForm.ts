import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { VehicleSchema, type VehicleFormValues } from "../../schemas/vehicleUnion.schema";
import { saveVehicleSuccess } from "../../store/vehicle/vehicleSlice";
import type { AppDispatch } from "../../store/store";
import type { Car, Truck } from "../../model/vehicle";

function defaultPkw(): Car {
  return {
    type: "pkw",
    engine: {
      typ: "",
      powerKw: 150,
      hubraumCcm: 2000,
      manufacturer: { name: "", land: "" },
      sensoren: [{ id: "oil-temp", typ: "Temperatur", einheit: "°C", min: 0, max: 150 }],
    },
    licenseplate: "",
    sitzplaetze: 4,
  };
}

function defaultLkw(): Truck {
  return {
    type: "lkw",
    engine: {
      typ: "",
      powerKw: 300,
      hubraumCcm: 6000,
      manufacturer: { name: "", land: "" },
      sensoren: [{ id: "oil-temp", typ: "Temperatur", einheit: "°C", min: 0, max: 150 }],
    },
    licenseplate: "",
    ladegewicht: 1000,
    achsen: 2,
  };
}

export function useVehicleForm() {
  const dispatch = useDispatch<AppDispatch>();

  // Defaultwerte müssen den Form-Typ erfüllen
  const initialDefaults = useMemo<VehicleFormValues>(() => defaultPkw(), []);

  const methods = useForm<VehicleFormValues>({
    resolver: zodResolver(VehicleSchema),
    defaultValues: initialDefaults,
    mode: "onChange",
    reValidateMode: "onChange",
    shouldUnregister: true,
  });

  // Typwechsel: optionales Reset auf passende Defaults
  const type = useWatch({ control: methods.control, name: "type" });

  useEffect(() => {
    if (type === "pkw") methods.reset(defaultPkw());
    if (type === "lkw") methods.reset(defaultLkw());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type]);

const onSubmit = methods.handleSubmit(
  (values) => {
    console.log("✅ submit values", values);
    dispatch(saveVehicleSuccess(values));
  },
  (errors) => {
    console.log("❌ submit blocked by validation", errors);
    console.log("isValid", methods.formState.isValid);
    console.log("isSubmitting", methods.formState.isSubmitting);
    console.log("values", methods.getValues());
  }
);
  return { methods, onSubmit };
}
