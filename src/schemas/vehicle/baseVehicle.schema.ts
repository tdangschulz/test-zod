// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle } from "../../model/vehicle";


const SensorSchema = schemaFor<IVehicle["equipments"][number]>()({
  id: z.string().min(1, { message: "Sensor-ID ist Pflicht" }),
  typ: z.string().min(1, { message: "Sensortyp ist Pflicht" }),
  einheit: z.string().min(1, { message: "Einheit ist Pflicht" }),
  min: z.number().min(0, { message: "Min darf nicht negativ sein" }),
  max: z.number().min(0, { message: "Max darf nicht negativ sein" }),
});


const ManufacturerSchema = schemaFor<IVehicle["manufacturer"]>()({
  name: z.string().min(1, { message: "Herstellername ist Pflicht" }),
  land: z.string().min(1, { message: "Herstellerland ist Pflicht" }),
});

export const BaseVehicleSchema = schemaFor<IVehicle>()({
  type: z.enum(["lkw", "pkw", "trailer"], { error: "Ungültiger Fahrzeugtyp" }),
  licenseplate: z.string().min(1, { message: "Kennzeichen ist Pflicht" }),
  manufacturer: ManufacturerSchema,
  equipments: z
    .array(SensorSchema)
    .min(1, { message: "Mindestens ein Sensor ist erforderlich" }),
});

