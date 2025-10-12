import { Controller, type Control } from "react-hook-form";

interface SelectFieldProps<T> {
  label: string;
  name: string;
  control: Control<any>;
  options: T[];
  error?: string;
  disabled?: boolean;
  placeholder?: string;
  getOptionLabel: (option: T) => string;
  getOptionValue: (option: T) => string | boolean | number;
}

export default function SelectField<T>({
  label,
  name,
  control,
  options,
  error,
  disabled,
  placeholder,
  getOptionLabel,
  getOptionValue,
}: SelectFieldProps<T>) {


  return (
    <div className="mb-4">
      <label className="form-label" htmlFor={name}>{label}</label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const value = field.value !== null ? String(field.value) : "";
          return (
            <div className="form-select-wrapper relative">
              <select
                id={name}
                value={value}
                disabled={disabled}
                className={`form-select ${error ? "error" : ""}`}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === "") field.onChange(null);
                  else if (val === "true") field.onChange(true);
                  else if (val === "false") field.onChange(false);
                  else field.onChange(Number(val));
                }}
              >
                {placeholder && (
                  <option value="" disabled hidden className="text-sm text-gray-400">
                    {placeholder}
                  </option>
                )}
                {options.map((option) => (
                  <option key={String(getOptionValue(option))} value={String(getOptionValue(option))}>
                    {getOptionLabel(option)}
                  </option>
                ))}
              </select>
            </div>
          );
        }}
      />

      {error && <p className="form-error-text">{error}</p>}
    </div>
  );
}
