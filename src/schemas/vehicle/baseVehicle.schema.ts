// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle } from "../../model/vehicle";

export const BaseVehicleSchema = schemaFor<IVehicle>()({
  type: z.enum(["lkw", "pkw", "trailer"], { error: "Ungültiger Fahrzeugtyp" }),
  licenseplate: z.string().min(1, { message: "Kennzeichen ist Pflicht" }),
});

