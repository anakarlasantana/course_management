import React from "react";
import { Controller, type Control } from "react-hook-form";
import { IMaskInput } from 'react-imask';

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
  mask,
  control,
  ...rest
}: InputProps) {
  const inputId = id || name;
  const InputComponent = mask ? IMaskInput : "input";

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
            className={`form-input ${error ? "error" : ""}`}
          />
        )}
      />
      {error && <p className="form-error-text">{error}</p>}
    </div>
  );
}
