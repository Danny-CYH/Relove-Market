import { useEffect, useRef } from "react";
import type { TextInputProps } from "../ComponentProps/TextInputProps";
import {
    txtInputBaseClasses,
    txtInputErrorClasses,
    txtInputSuccessClasses,
    txtInputVariantBorderClasses,
    txtInputVariantClasses,
    txtInputWidthClasses,
} from "@/Utils/txtinput.config";

export default function TextInput({
    type = "text",
    className = "",
    isFocused = false,
    fullWidth = true,
    id,
    label,
    icon = null,
    iconPosition = "left",
    onIconClick,
    iconLabel = "Input icon action",
    variant = "default", // 'default' | 'white' | 'transparent' | 'dark'
    error = false,
    message,
    messageType,
    ...props
}: TextInputProps) {
    // getting input from input field without rerendering the page
    const localRef = useRef<HTMLInputElement>(null);

    // generete
    const messageId = `${id}-message`;
    const hasError = error || messageType === "error";
    const hasSuccess = !hasError && messageType === "success";
    const borderClasses = hasError
        ? txtInputErrorClasses
        : hasSuccess
          ? txtInputSuccessClasses
          : txtInputVariantBorderClasses[variant];
    const describedBy = [
        props["aria-describedby"],
        message ? messageId : undefined,
    ]
        .filter(Boolean)
        .join(" ");

    // Changed based on user focused on the input field
    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    // input field rendering part
    const inputElement = (
        <input
            {...props}
            id={id}
            aria-describedby={describedBy || undefined}
            aria-invalid={hasError || props["aria-invalid"]}
            type={type}
            className={`
                ${txtInputBaseClasses}
                ${txtInputWidthClasses[fullWidth ? "full" : "fixed"]}
                ${txtInputVariantClasses[variant]}
                ${borderClasses}
                ${icon ? (iconPosition === "left" ? "pl-11" : "pr-11") : ""}
                ${className}
            `}
            ref={localRef}
        />
    );

    const iconPositionClasses =
        iconPosition === "left" ? "left-0 pl-4" : "right-0 pr-4";
    const iconClasses = `absolute top-0 z-10 flex h-[44px] items-center text-gray-400 ${iconPositionClasses}`;

    return (
        <div className={txtInputWidthClasses[fullWidth ? "full" : "fixed"]}>
            {label && (
                <label
                    htmlFor={id}
                    className="mb-3 block text-sm font-medium text-black dark:text-white"
                >
                    {label}
                </label>
            )}
            <div className="relative">
                {icon &&
                    (onIconClick ? (
                        <button
                            type="button"
                            aria-label={iconLabel}
                            onClick={onIconClick}
                            className={`${iconClasses} focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500`}
                        >
                            {icon}
                        </button>
                    ) : (
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none ${iconClasses}`}
                        >
                            {icon}
                        </span>
                    ))}
                {inputElement}
            </div>
            {message && (
                <p
                    id={messageId}
                    role={messageType === "error" ? "alert" : "status"}
                    className={`mt-1.5 text-xs ${
                        hasError
                            ? "text-red-600"
                            : hasSuccess
                              ? "text-emerald-600"
                              : "text-gray-600 dark:text-gray-300"
                    }`}
                >
                    {message}
                </p>
            )}
        </div>
    );
}
