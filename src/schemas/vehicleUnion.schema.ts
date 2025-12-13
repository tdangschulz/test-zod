// src/schemas/vehicle.schema.ts
import { z } from "zod";
import type { ZodType } from "zod";

import { LkwSchema } from "./vehicle/truck.schema";
import { PkwSchema } from "./vehicle/car.schema";
import type { IVehicle, Car, Truck, Trailer } from "../model/vehicle";
import { TrailerSchema } from "./vehicle/trailer.schema";

export const VehicleSchema =
  z.discriminatedUnion("type", [LkwSchema, PkwSchema, TrailerSchema]) satisfies ZodType<IVehicle>;

// Optional: Subtypen checken
export const _VehiclePkwCheck = PkwSchema satisfies ZodType<Car>;
export const _VehicleLkwCheck = LkwSchema satisfies ZodType<Truck>;
export const _TrailerCheck = TrailerSchema satisfies ZodType<Trailer>;

export type VehicleFormValues = z.infer<typeof VehicleSchema>;

