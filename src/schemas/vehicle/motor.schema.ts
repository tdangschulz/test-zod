// src/schemas/vehicle/motor.schema.ts
import { z } from "zod";
import type { Engine } from "../../model/vehicle";
import { numberProcessor, schemaFor } from "../validationHelper";


/* ───────────────── Motor ───────────────── */
export const MotorSchema = schemaFor<Engine>()({
  typ: z.string().min(1, { message: "Motortyp ist Pflicht" }),
  powerKw: z.preprocess(numberProcessor, z
    .number({ error: "Muss eine Zahl sein" })
    .min(1, { message: "Leistung muss mindestens 1 kW sein" })
    .max(2000, { message: "Leistung darf maximal 2000 kW sein" })),

  hubraumCcm: z.preprocess(
    numberProcessor,
    z.number({ error: "Muss eine Zahl sein" }).min(100, { message: "Hubraum muss mindestens 100 ccm sein" })),
  wltp: z.preprocess(
    numberProcessor,
    z.number().min(1, { message: "WLTP muss größer 0 sein" }).optional()
  ),
})
