// src/schemas/vehicle/motor.schema.ts
import { z } from "zod";

export const MotorSchema = z
  .object({
    typ: z.string().min(1, { message: "Motortyp ist Pflicht" }),
    leistungKw: z
      .number()
      .min(1, { message: "Leistung muss mindestens 1 kW sein" })
      .max(2000, { message: "Leistung darf maximal 2000 kW sein" }),
    hubraumCcm: z
      .number()
      .min(100, { message: "Hubraum muss mindestens 100 ccm sein" }),
    hersteller: z
      .object({
        name: z.string().min(1, { message: "Herstellername ist Pflicht" }),
        land: z.string().min(1, { message: "Herstellerland ist Pflicht" }),
      })
      .strict(),
    sensoren: z
      .array(
        z
          .object({
            id: z.string().min(1, { message: "Sensor-ID ist Pflicht" }),
            typ: z.string().min(1, { message: "Sensortyp ist Pflicht" }),
            einheit: z.string().min(1, { message: "Einheit ist Pflicht" }),
            min: z.number().min(0, { message: "Min darf nicht negativ sein" }),
            max: z.number().min(0, { message: "Max darf nicht negativ sein" }),
          })
          .strict()
      )
      .min(1, { message: "Mindestens ein Sensor ist erforderlich" }),
  })
  .strict();
