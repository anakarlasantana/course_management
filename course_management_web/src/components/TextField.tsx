import React from "react";
import { Controller, type Control } from "react-hook-form";
import { InputMask } from "@react-input/mask";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  mask?: string;
  control: Control<any>; 
}

export default function Input({
  label,
  name,
  id,
  error,
  className,
  mask,
  control,
  ...rest
}: InputProps) {
  const inputId = id || name;
  const InputComponent = mask ? InputMask : "input";

  return (
    <div className="mb-4">
      <label
        htmlFor={inputId}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <InputComponent
            id={inputId}
            {...field}
            mask={mask}
            {...rest}
            className={`w-full px-4 py-2 border rounded-lg shadow-sm transition duration-150
              ${
                error
                  ? "border-red-500 focus:ring-red-500 focus:border-red-500"
                  : "border-gray-300 focus:ring-blue-500 focus:border-blue-500"
              }
              ${className}`}
          />
        )}
      />

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
