// src/schemas/vehicle/lkw.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import { BaseVehicleSchema } from "./baseVehicle.schema";
import type { IVehicle, Truck } from "../../model/vehicle";
import { MotorSchema } from "./motor.schema";
import { requireEngineFieldWhenEquipment } from "./requireEngineValueWhenEquipment";

// Nur die Lkw-spezifischen Felder (alles, was NICHT in BaseVehicle ist)
type TruckExtras = Omit<Truck, keyof IVehicle>;

const LkwExtrasSchema = schemaFor<TruckExtras>()({
  type: z.literal("lkw"),
  engine: MotorSchema,
  ladegewicht: z
    .number({ error: "Ladegewicht muss eine Zahl sein" })
    .min(1, { message: "Ladegewicht muss mindestens 1 kg sein" }),
  achsen: z
    .number({ error: "Achsen müssen eine Zahl sein" })
    .min(2, { message: "Mindestens 2 Achsen erforderlich" }),
});

export const LkwSchema = BaseVehicleSchema.extend(LkwExtrasSchema.shape).superRefine(
  (data, ctx) => {
    if (data.ladegewicht > 10000 && data.achsen < 3) {
      ctx.addIssue({
        path: ["achsen"],
        code: z.ZodIssueCode.custom,
        message: "Bei Ladegewicht > 10t sind mindestens 3 Achsen erforderlich",
      });
    }
  }
).superRefine(requireEngineFieldWhenEquipment);


// Optional zusätzlich: sicherstellen, dass das Schema wirklich Lkw validiert:
export const _LkwSchemaTypecheck = LkwSchema satisfies z.ZodType<Truck>;
