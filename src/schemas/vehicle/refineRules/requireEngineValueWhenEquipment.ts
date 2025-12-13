import { z } from "zod";
import type { Engine, Equipment } from "../../../model/vehicle";

type WithEngineAndEquipments = {
  engine: Engine;
  equipments?: Equipment[];
};

export const requireEngineFieldWhenEquipment = (
  data: WithEngineAndEquipments,
  ctx: z.RefinementCtx<WithEngineAndEquipments>
) => {
  const hasTurboSensor =
    data.equipments?.some((e) => e.prNumber === "123") ?? false;

  if (!hasTurboSensor) return;

  const value = data.engine.wltp;

  if (!value || value < 0.1) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["engine", "wltp"] as const satisfies ["engine", keyof WithEngineAndEquipments["engine"]],
      message:
        "WLTP muss gesetzt sein, wenn das Equipment mit PR-Nummer '123' (Turbo-Sensor) vorhanden ist.",
    });
  }
};
