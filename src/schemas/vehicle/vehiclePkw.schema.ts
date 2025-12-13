// src/schemas/vehicle/pkw.schema.ts
import { z } from "zod";
import { schemaFor } from "../schemaFor";
import { BaseVehicleSchema } from "./baseVehicle.schema";
import type { IVehicle, Car } from "../../model/vehicle";

type PkwExtras = Omit<Car, keyof IVehicle>;

const PkwExtrasSchema = schemaFor<PkwExtras>()({
  type: z.literal("pkw"),
  sitzplaetze: z
    .number({ error: "Sitzplätze müssen eine Zahl sein" })
    .min(1, { message: "Mindestens 1 Sitzplatz erforderlich" }),
});

export const PkwSchema = BaseVehicleSchema.extend(PkwExtrasSchema.shape);
