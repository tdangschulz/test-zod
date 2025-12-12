import { z } from "zod";
import { BaseVehicleSchema } from "./baseVehicle.schema";

export const LkwSchema = BaseVehicleSchema.extend({
    type: z.literal("lkw"),
    ladegewicht: z
        .number({ error: "Ladegewicht muss eine Zahl sein" })
        .min(1, { message: "Ladegewicht muss mindestens 1 kg sein" }),
    achsen: z
        .number({ error: "Achsen müssen eine Zahl sein" })
        .min(2, { message: "Mindestens 2 Achsen erforderlich" })
}).superRefine((data, ctx) => {
    if (data.ladegewicht > 10000 && data.achsen < 3) {
        ctx.addIssue({
            path: ["achsen"],
            code: z.ZodIssueCode.custom,
            message: "Bei Ladegewicht > 10t sind mindestens 3 Achsen erforderlich"
        });
    }
});

export type Lkw = z.infer<typeof LkwSchema>;
