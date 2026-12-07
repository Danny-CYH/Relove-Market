import React from "react";

// utils
import { BtnVariant, btnSize, btnPosition } from "@/Utils/button.config";

export interface ButtonProps {
    children?: React.ReactNode;

    className?: string;
    disabled?: boolean;
    fullWidth?: boolean;
    fontSize?: "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl";
    iconSize?: string;
    iconPosition?: "left" | "right";
    isLoading?: boolean;
    loadingText?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    btnSize?: btnSize;
    btnType?: "button" | "submit" | "reset";
    btnVariant?: BtnVariant;
    btnPosition?: btnPosition;
    btnText?: string;
    onClick?: () => void;
}
