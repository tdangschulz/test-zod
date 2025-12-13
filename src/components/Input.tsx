// src/components/form/RHFInput.tsx
import * as React from "react";
import { useFormContext } from "react-hook-form";
import type { FieldPath, FieldValues, RegisterOptions } from "react-hook-form";
import type { VehicleFormValues } from "../schemas/vehicleUnion.schema";



export type RHFInputProps<T extends FieldValues, P extends FieldPath<T>> = {
  name: P;
  label?: string;
  type?: React.HTMLInputTypeAttribute;
  registerOptions?: RegisterOptions<T, P>;
  inputProps?: Omit<React.InputHTMLAttributes<HTMLInputElement>, "name" | "type">;
};

export function RHFInput<T extends FieldValues, P extends FieldPath<T>>(
  props: RHFInputProps<T, P>
) {
  const { name, label, type, registerOptions, inputProps } = props;

  const { register, getFieldState, formState } = useFormContext<T>();
  const state = getFieldState(name, formState);

  return (
    <label>
      {label ?? String(name)}
      <input type={type} {...register(name, registerOptions)} {...inputProps} />
      {state.error && <p>{state.error.message}</p>}
    </label>
  );
}

export type VehicleInputProps<P extends FieldPath<VehicleFormValues>> =
  RHFInputProps<VehicleFormValues, P>;

export function VehicleInput<P extends FieldPath<VehicleFormValues>>(
  props: VehicleInputProps<P>
) {
  return <RHFInput<VehicleFormValues, P> {...props} />;
}
