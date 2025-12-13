// src/schemas/vehicle.schema.ts
import type { ZodType } from "zod";
import { z } from "zod";

import type { IVehicle } from "../model/vehicle";
import { PkwSchema } from "./vehicle/car.schema";
import { TrailerSchema } from "./vehicle/trailer.schema";
import { TruckSchema } from "./vehicle/truck.schema";

export const VehicleSchema =
  z.discriminatedUnion("type", [TruckSchema, PkwSchema, TrailerSchema]) satisfies ZodType<IVehicle>;

export type VehicleFormValues = z.infer<typeof VehicleSchema>;

