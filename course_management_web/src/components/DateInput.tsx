import React from "react";
import { Controller, type Control } from "react-hook-form";
import { formatDateForInput } from "../utils/FormatDate";

interface DateInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  control: Control<any>;
  error?: string;
}

export default function DateInput({ label, name, control, error, ...rest }: DateInputProps) {
  return (
    <div className="mb-4">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const valueString = field.value ? formatDateForInput(field.value) : "";
          return (
            <input
              type="date"
              id={name}
              {...field}
              {...rest}
              value={valueString}
              onChange={(e) => field.onChange(e.target.value ? new Date(e.target.value) : null)}
              className={`w-full px-4 py-2 border rounded-lg shadow-sm transition duration-150
                ${error
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                }`}
            />
          );
        }}
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}