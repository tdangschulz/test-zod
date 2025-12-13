// src/schemas/vehicle/baseVehicle.schema.ts
import { z } from "zod";
import { schemaFor } from "../schemaFor";
import { MotorSchema } from "./motor.schema";
import type { IVehicle } from "../../model/vehicle";

export const BaseVehicleSchema = schemaFor<IVehicle>()({
  type: z.enum(["lkw", "pkw"], { error: "Ungültiger Fahrzeugtyp" }),
  engine: MotorSchema,
  licenseplate: z.string().min(1, { message: "Kennzeichen ist Pflicht" }),
});

