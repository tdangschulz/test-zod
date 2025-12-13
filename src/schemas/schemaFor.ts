import { z } from "zod";

type ZodShape<T> = {
  [K in keyof T]-?: z.ZodTypeAny;
};

export function schemaFor<T>() {
  return <S extends ZodShape<T>>(shape: S) =>
    z.object(shape).strict();
}