import { FieldError } from "./FieldError";
import { getValidOptions } from "./helpers";
import type { SelectFieldProps } from "./types";

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder = "Selecionar",
  error,
}: SelectFieldProps) {
  const validOptions = getValidOptions(options);

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400"
      >
        <option value="">{placeholder}</option>
        {validOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <FieldError message={error} />
    </div>
  );
}
