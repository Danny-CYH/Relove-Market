import React from "react";

import { ArrowRight, Check, Loader2, Plus, Search, Trash2 } from "lucide-react";

// components
import { Button } from "../../resources/js/Components/Ui/Button";

const buttonStoryMetadata = {
    title: "UI/Button",
    component: Button,
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
    },
    args: {
        btnType: "button",
        btnText: "Button",
    },
};

export default buttonStoryMetadata;

export const PrimaryAction = {
    args: {
        btnVariant: "primary",
        btnText: "Save changes",
    },
};

export const SecondaryAction = {
    args: {
        btnVariant: "secondary",
        btnText: "Cancel",
    },
};

export const OutlinedAction = {
    args: {
        btnVariant: "outline",
        btnText: "View details",
    },
};

export const SuccessAction = {
    args: {
        btnVariant: "success",
        btnText: "Confirm",
    },
};

export const SoftSuccessAction = {
    args: {
        btnVariant: "successSoft",
        btnText: "Added",
    },
};

export const DangerAction = {
    args: {
        btnVariant: "danger",
        btnText: "Delete",
    },
};

export const SoftDangerAction = {
    args: {
        btnVariant: "dangerSoft",
        btnText: "Remove item",
    },
};

export const OutlinedDangerAction = {
    args: {
        btnVariant: "dangerOutline",
        btnText: "Delete item",
    },
};

export const SoftWarningAction = {
    args: {
        btnVariant: "warningSoft",
        btnText: "Review required",
    },
};

export const SoftNeutralAction = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Not now",
    },
};

export const DarkAction = {
    args: {
        btnVariant: "black",
        btnText: "Continue",
    },
};

export const SmallSize = {
    args: {
        btnVariant: "neutralSoft",
        btnSize: "sm",
        btnText: "Small button",
    },
};

export const MediumSize = {
    args: {
        btnVariant: "neutralSoft",
        btnSize: "md",
        btnText: "Medium button",
    },
};

export const LargeSize = {
    args: {
        btnVariant: "neutralSoft",
        btnSize: "lg",
        btnText: "Large button",
    },
};

export const PillShape = {
    args: {
        btnVariant: "neutralSoft",
        btnSize: "pill",
        btnText: "Shop now",
    },
};

export const IconOnly = {
    args: {
        btnVariant: "neutralSoft",
        btnSize: "icon",
        btnText: "",
        icon: <Plus />,
        iconPosition: "left",
        className: "rounded-full",
    },
};

export const IconOnLeft = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Create item",
        icon: <Plus />,
        iconPosition: "left",
        iconSize: "w-4 h-4",
    },
};

export const IconOnRight = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Continue",
        icon: <ArrowRight />,
        iconPosition: "right",
        iconSize: "w-4 h-4",
    },
};

export const LoadingWithSpinner = {
    args: {
        btnVariant: "danger",
        btnText: "Save changes",
        isLoading: true,
        loadingText: "Saving...",
    },
};

export const Disabled = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Unavailable",
        disabled: true,
    },
};

export const FullWidth = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Continue",
        fullWidth: true,
    },
};

export const SubmitButton = {
    args: {
        btnVariant: "neutralSoft",
        btnType: "submit",
        btnText: "Submit form",
    },
};

export const ResetButton = {
    args: {
        btnType: "reset",
        btnVariant: "outline",
        btnText: "Reset form",
    },
};

export const CustomClassName = {
    args: {
        btnVariant: "neutralSoft",
        btnText: "Custom styled",
        className: "rounded-full px-8 shadow-lg",
    },
};

export const IconWithSuccessAction = {
    args: {
        btnVariant: "success",
        btnText: "Completed",
        icon: <Check />,
        iconPosition: "left",
        iconSize: "w-4 h-4",
    },
};

export const IconWithDestructiveAction = {
    args: {
        btnVariant: "danger",
        btnText: "Delete item",
        icon: <Trash2 />,
        iconPosition: "left",
        iconSize: "w-4 h-4",
    },
};
