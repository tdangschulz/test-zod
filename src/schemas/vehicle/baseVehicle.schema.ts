// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle } from "../../model/vehicle";


const ManufacturerSchema = schemaFor<IVehicle["manufacturer"]>()({
  name: z.string().min(1, { message: "Herstellername ist Pflicht" }),
  land: z.string().min(1, { message: "Herstellerland ist Pflicht" }),
});

export const BaseVehicleSchema = schemaFor<IVehicle>()({
  type: z.enum(["lkw", "pkw", "trailer"], { error: "Ungültiger Fahrzeugtyp" }),
  licenseplate: z.string().min(1, { message: "Kennzeichen ist Pflicht" }),
  manufacturer: ManufacturerSchema,
});

