import { z } from "zod";
import { BaseVehicleSchema } from "./baseVehicle.schema";

export const PkwSchema = BaseVehicleSchema.extend({
    type: z.literal("pkw"),
    sitzplaetze: z
        .number({ error: "Sitzplätze müssen eine Zahl sein" })
        .min(1, { error: "Mindestens 1 Sitzplatz erforderlich" })
});

export type Pkw = z.infer<typeof PkwSchema>;
