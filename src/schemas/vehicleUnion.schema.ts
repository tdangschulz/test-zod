import { z } from "zod";
import { LkwSchema } from "./vehicle/vehicleLkw.schema";
import { PkwSchema } from "./vehicle/vehiclePkw.schema";

export const VehicleSchema = z.discriminatedUnion("type", [LkwSchema, PkwSchema]);
export type Vehicle = z.infer<typeof VehicleSchema>;
export type VehiclePkw = Extract<Vehicle, { type: "pkw" }>;
export type VehicleLkw = Extract<Vehicle, { type: "lkw" }>;

