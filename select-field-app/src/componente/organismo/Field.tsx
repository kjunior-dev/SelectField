import { FieldError } from "./FieldError";
import type { FieldProps } from "./types";

export function Field({
  htmlFor,
  label,
  error,
  required = false,
  children,
}: FieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="flex gap-1 text-sm font-medium text-slate-700">
        {label}
        {required ? <span className="text-rose-500">*</span> : null}
      </label>

      <div>{children}</div>

      <FieldError message={error} />
    </div>
  );
}
