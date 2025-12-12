import { z } from "zod";

export const MotorSchema = z.object({
    typ: z.string().min(1, { message: "Motortyp ist Pflicht" }),
    leistungKw: z
        .number()
        .min(1, { message: "Leistung muss mindestens 1 kW sein" })
});

export type Motor = z.infer<typeof MotorSchema>;
