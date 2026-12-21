import * as React from "react";

import { Stack, type StackProps } from "../primitives/layout/Stack";

/** What FormField gives its control so the label, hint and error are connected to it. */
export type FormControlProps = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  required?: boolean;
};

export type FormFieldProps = Omit<StackProps, "children"> & {
  label: React.ReactNode;
  /** Help text under the control. */
  hint?: React.ReactNode;
  /** An error message: shown under the control, which is marked aria-invalid. */
  error?: React.ReactNode;
  /** Marks the control required and adds an asterisk to the label (hidden from screen readers). */
  required?: boolean;
  /** The control's id; generated when left out (or taken from the control itself). */
  controlId?: string;
  /**
   * One control (Input, Textarea, Select, or any element taking these props), or a function
   * that receives the props to spread on it.
   */
  children: React.ReactElement | ((control: FormControlProps) => React.ReactNode);
};

/**
 * A label, a control, a hint and an error, connected for screen readers: the label points
 * at the control, the hint and error describe it, and an error marks it invalid.
 *
 * @example
 * <FormField label="Email" hint="We never share it." error={errors.email} required>
 *   <Input type="email" name="email" />
 * </FormField>
 */
export function FormField({
  label,
  hint,
  error,
  required,
  controlId,
  children,
  gap = "1",
  className,
  ...props
}: FormFieldProps) {
  const generated = React.useId();
  const child = typeof children === "function" ? null : children;
  const childProps = (child?.props ?? {}) as { id?: string; "aria-describedby"?: string };
  const id = controlId ?? childProps.id ?? `field-${generated}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  const describedBy = [childProps["aria-describedby"], hintId, errorId].filter(Boolean).join(" ") || undefined;
  const control: FormControlProps = {
    id,
    "aria-describedby": describedBy,
    ...(error ? { "aria-invalid": true as const } : {}),
    ...(required ? { required: true } : {}),
  };

  return (
    <Stack gap={gap} className={["form-field", className].filter(Boolean).join(" ")} {...props}>
      <label htmlFor={id} className="form-field-label">
        {label}
        {required && (
          <span className="form-field-required" aria-hidden="true">
            {" "}*
          </span>
        )}
      </label>
      {typeof children === "function" ? children(control) : React.cloneElement(children, control)}
      {hint && (
        <p id={hintId} className="form-field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="form-field-error">
          {error}
        </p>
      )}
    </Stack>
  );
}
