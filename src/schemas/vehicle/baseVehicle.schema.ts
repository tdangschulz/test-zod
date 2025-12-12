import { z } from "zod";
import { MotorSchema } from "./motor.schema";

export const BaseVehicleSchema = z.object({
    type: z.enum(["lkw", "pkw"], { error: "Ungültiger Fahrzeugtyp" }),
    motor: MotorSchema,
    kennzeichen: z
        .string()
        .min(1, { message: "Kennzeichen ist Pflicht" })
});

export type BaseVehicle = z.infer<typeof BaseVehicleSchema>;
