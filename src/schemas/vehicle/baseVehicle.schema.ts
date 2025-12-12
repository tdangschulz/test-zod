import { z } from "zod";

export const BaseVehicleSchema = z.object({
    type: z.enum(["lkw", "pkw"], { error: "Ungültiger Fahrzeugtyp" }),
    motor: z.string().min(1, { error: "Motor ist Pflicht" }),
    kennzeichen: z
        .string()
        .min(1, { message: "Kennzeichen ist Pflicht" })
});

export type BaseVehicle = z.infer<typeof BaseVehicleSchema>;
