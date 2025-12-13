// src/schemas/vehicle/pkw.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import { BaseVehicleSchema } from "./vehicle.schema";
import type { IVehicle, Car } from "../../model/vehicle";
import { MotorSchema } from "./motor.schema";
import { requireEngineFieldWhenEquipment } from "./refineRules/requireEngineValueWhenEquipment";

type PkwExtras = Omit<Car, keyof IVehicle>;

// Pkw schema: type + engine + sitzplaetze
export const PkwExtrasSchema = BaseVehicleSchema.extend(
  schemaFor<PkwExtras>()({
    type: z.literal("pkw"),
    engine: MotorSchema,
    seats: z.number().min(1, { message: "Mindestens 1 Sitzplatz erforderlich" }),
  }).shape
);


export const PkwSchema = BaseVehicleSchema.extend(PkwExtrasSchema.shape).superRefine(requireEngineFieldWhenEquipment);
