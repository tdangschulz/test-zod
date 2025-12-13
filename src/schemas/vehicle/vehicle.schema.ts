// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle } from "../../model/vehicle";
import { EquipmentSchema } from "./equipment.schema";
import { ManufacturerSchema } from "./manufacturer.schema";


export const BaseVehicleSchema = schemaFor<IVehicle>()({
  type: z.enum(["lkw", "pkw", "trailer"], { error: "Ungültiger Fahrzeugtyp" }),
  licenseplate: z.string().min(1, { message: "Kennzeichen ist Pflicht" }),
  manufacturer: ManufacturerSchema,
  equipments: z
    .array(EquipmentSchema).optional()
    .default([]),
})

