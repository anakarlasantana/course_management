import React, { type ButtonHTMLAttributes, type ReactNode, type ElementType } from "react";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "tab" | "danger";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    active?: boolean;
    children: ReactNode;
    icon?: ElementType;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    className,
    variant = "primary",
    active = false,
    icon: Icon,
    disabled = false,
    ...props
}) => {
    const baseStyles = "px-4 py-2 rounded-md font-medium transition-all duration-200 inline-flex items-center justify-center";

    const variantStyles = clsx({
        "btn-primary": variant === "primary",
        "bg-gray-100 text-gray-800 hover:bg-gray-200": variant === "secondary",
        "border-b-2 pb-2 text-sm font-medium transition-all": variant === "tab",
        "bg-red-500 text-white hover:bg-red-600 focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-sm": variant === "danger",
    });

    const activeStyles = active
        ? variant === "tab"
            ? "bg-primary text-blue-100 border-primary"
            : "border-primary text-primary bg-primary"
        : variant === "tab"
            ? "border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"
            : "";

    const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : '';

    return (
        <button
            className={clsx(baseStyles, variantStyles, activeStyles, disabledClasses, className)}
            disabled={disabled}
            {...props}
        >
            {Icon && (
                <Icon className="w-4 h-4 mr-2" />
            )}
            {children}
        </button>
    );
};
