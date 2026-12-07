import React from "react";

// components
import LoadingSpinner from "./LoadingSpinner";
import { ButtonProps } from "../ComponentProps/ButtonProps";

// utils
import {
    baseClasses,
    variantClasses,
    sizeClasses,
    fontSizeClasses,
    positionClasses,
} from "@/Utils/button.config";

const joinClasses = (...classes: (string | false | undefined)[]) =>
    classes.filter(Boolean).join(" ");

export function Button(props: ButtonProps) {
    const isDisabled = props.disabled;
    const btn_text = props.btnText;

    const renderContent = (text: React.ReactNode) => {
        if (props.isLoading) {
            return (
                <>
                    <span
                        className={joinClasses(props.iconSize, "inline-flex")}
                    >
                        {props.icon ? (
                            <span className="animate-spin">{props.icon}</span>
                        ) : (
                            <LoadingSpinner />
                        )}
                    </span>
                    {props.loadingText || text || "Loading..."}
                </>
            );
        }

        return (
            <>
                {props.iconPosition === "left" && (
                    <span className={`${props.iconSize} mr-1`}>
                        {props.icon}
                    </span>
                )}
                {text}
                {props.iconPosition === "right" && (
                    <span className={`${props.iconSize} ml-1`}>
                        {props.icon}
                    </span>
                )}
            </>
        );
    };

    return (
        <button
            type={props.btnType}
            disabled={isDisabled}
            onClick={props.onClick}
            className={joinClasses(
                baseClasses,
                variantClasses[props.btnVariant],
                sizeClasses[props.btnSize] || sizeClasses.md,
                fontSizeClasses[props.fontSize] || fontSizeClasses.base,
                positionClasses[props.btnPosition] || positionClasses.left,
                props.className,
            )}
        >
            {renderContent(btn_text)}
        </button>
    );
}

export default Button;
