// src/schemas/vehicle/vehicleTrailer.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { IVehicle, Trailer } from "../../model/vehicle";
import { BaseVehicleSchema } from "./baseVehicle.schema";

type TrailerExtras = Omit<Trailer, keyof IVehicle>;

const TrailerExtrasSchema = schemaFor<TrailerExtras>()({
  type: z.literal("trailer"),
  zulGesamtgewichtKg: z
    .number({ error: "Muss eine Zahl sein" })
    .min(1, { message: "Muss mindestens 1 kg sein" }),
});

export const TrailerSchema = BaseVehicleSchema.extend(TrailerExtrasSchema.shape);
