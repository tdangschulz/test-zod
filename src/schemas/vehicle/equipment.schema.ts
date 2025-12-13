// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle } from "../../model/vehicle";

export const EquipmentSchema = schemaFor<IVehicle["equipments"][number]>()({
  id: z.string().min(1, { message: "Sensor-ID ist Pflicht" }),
  typ: z.string().min(1, { message: "Sensortyp ist Pflicht" }),
  prNumber: z.string().min(1, { message: "Einheit ist Pflicht" }),
  amount: z.number().min(0, { message: "Die Anzahl darf nicht negativ sein" }),
});