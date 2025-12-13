// src/schemas/vehicle/motor.schema.ts
import { z } from "zod";
import { schemaFor } from "../validationHelper";
import type { Engine } from "../../model/vehicle";

/* ───────────────── Hersteller ───────────────── */

const HerstellerSchema = schemaFor<Engine["manufacturer"]>()({
  name: z.string().min(1, { message: "Herstellername ist Pflicht" }),
  land: z.string().min(1, { message: "Herstellerland ist Pflicht" }),
});

/* ───────────────── Sensor ───────────────── */

const SensorSchema = schemaFor<Engine["sensoren"][number]>()({
  id: z.string().min(1, { message: "Sensor-ID ist Pflicht" }),
  typ: z.string().min(1, { message: "Sensortyp ist Pflicht" }),
  einheit: z.string().min(1, { message: "Einheit ist Pflicht" }),
  min: z.number().min(0, { message: "Min darf nicht negativ sein" }),
  max: z.number().min(0, { message: "Max darf nicht negativ sein" }),
});

/* ───────────────── Motor ───────────────── */

export const MotorSchema = schemaFor<Engine>()({
  typ: z.string().min(1, { message: "Motortyp ist Pflicht" }),

  powerKw: z
    .number()
    .min(1, { message: "Leistung muss mindestens 1 kW sein" })
    .max(2000, { message: "Leistung darf maximal 2000 kW sein" }),

  hubraumCcm: z
    .number()
    .min(100, { message: "Hubraum muss mindestens 100 ccm sein" }),

  manufacturer: HerstellerSchema,

  sensoren: z
    .array(SensorSchema)
    .min(1, { message: "Mindestens ein Sensor ist erforderlich" }),
});
