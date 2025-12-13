import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef } from "react";
import { useForm, type FieldErrors, type FieldValues } from "react-hook-form";
import { useSelector } from "react-redux";
import type { z } from "zod";

type AnyState = any;

export function useEntityValidationForm<
  TFormValues extends FieldValues,
  TSchema extends z.ZodType<TFormValues, any, any>,
  TEntity
>(params: {
  schema: TSchema;
  entitySelector: (state: AnyState) => TEntity | null;
  handleSubmit: (entity: TEntity) => void;
  onErrorSubmit: (errors: FieldErrors<TFormValues>, data: TEntity | undefined) => void;
}) {
  const rawEntity = useSelector(params.entitySelector);

  // Redux/Backend -> Form nur über Zod (kein cast nötig)
  const currentEntity: TFormValues | null = useMemo(() => {
    if (!rawEntity) return null;

    const parsed = params.schema.safeParse(rawEntity);
    if (!parsed.success) {
      console.error("❌ Invalid entity from store:", parsed.error);
      return null;
    }
    return parsed.data;
  }, [rawEntity, params.schema]);

  const methods = useForm<TFormValues>({
    resolver: zodResolver(params.schema) as any,
    mode: "onChange",
    reValidateMode: "onChange",
    shouldUnregister: true,
  });

  const lastAppliedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!currentEntity) return;
    if (methods.formState.isDirty) return;

    const sig = JSON.stringify(currentEntity);
    if (lastAppliedRef.current === sig) return;

    methods.reset(currentEntity);
    lastAppliedRef.current = sig;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentEntity]);

  const onSubmit = methods.handleSubmit(
    (values) => {
      // values ist bereits TFormValues; optional nochmal hart absichern:
      const parsed = params.schema.safeParse(values);
      if (!parsed.success) {
        console.error("❌ submit values invalid (should not happen)", parsed.error);
        return;
      }
      params.handleSubmit(parsed.data);
    },
    (errors) => {
      const parsed = params.schema.safeParse(methods.getValues());
      params.onErrorSubmit(errors, parsed.data);
    }
  );

  return { methods, onSubmit, ready: !!currentEntity };
}
