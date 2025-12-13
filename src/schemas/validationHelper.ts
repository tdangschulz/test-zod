import { z } from "zod";

type ZodShape<T> = {
  [K in keyof T]-?: z.ZodType<T[K]>;
};

export function schemaFor<T> () {
  return <S extends ZodShape<T>> (shape: S) => z.object(shape).strict();
}


export const numberProcessor = (val: number | null | undefined) => (Number.isNaN(val) ? undefined : val);