// src/schemas/vehicle.schema.ts
import { z } from "zod";
import type { ZodType } from "zod";

import { LkwSchema } from "./vehicle/vehicleLkw.schema";
import { PkwSchema } from "./vehicle/vehiclePkw.schema";
import type { IVehicle, Car, Truck } from "../model/vehicle";

export const VehicleSchema =
  z.discriminatedUnion("type", [LkwSchema, PkwSchema]) satisfies ZodType<IVehicle>;

// Optional: Subtypen checken
export const _VehiclePkwCheck = PkwSchema satisfies ZodType<Car>;
export const _VehicleLkwCheck = LkwSchema satisfies ZodType<Truck>;

export type VehicleFormValues = z.infer<typeof VehicleSchema>;

