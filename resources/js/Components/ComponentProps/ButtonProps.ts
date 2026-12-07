import React from "react";

// utils
import { BtnVariant, btnSize, btnPosition } from "@/Utils/button.config";

export interface ButtonProps {
    children?: React.ReactNode;

    className?: string;
    disabled?: boolean;
    fullWidth: boolean;
    fontSize?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
    icon: React.ReactNode;
    iconSize?: string;
    iconPosition?: "left" | "right";
    isLoading: boolean;
    loadingText?: string;
    btnSize?: btnSize;
    btnType: "button" | "submit" | "reset";
    btnVariant: BtnVariant;
    btnPosition?: btnPosition;
    btnText: string;
    onClick: () => void;
}
