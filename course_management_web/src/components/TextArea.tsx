import React from "react";
import { Controller, type Control } from "react-hook-form";

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
  control: Control<any>;
  error?: string;
  rows?: number;
}

export default function TextArea({
  label,
  name,
  control,
  error,
  rows,
  ...rest
}: TextAreaProps) {
  return (
    <div className="mb-4">
      <label className="form-label" htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <textarea
            id={name}
            {...field}
            rows={rows}
            {...rest}
            className={`form-input ${error ? "error" : ""}`}
          />
        )}
      />
      {error && <p className="form-error-textarea">{error}</p>}
    </div>
  );
}
