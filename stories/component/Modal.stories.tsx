import React from "react";

import {
    AlertTriangle,
    CheckCircle,
    Clock,
    Info,
    ShieldAlert,
} from "lucide-react";

import { Modal } from "../../resources/js/Components/Ui/Modal";

const handleClose = () => {};
const handlePrimaryAction = () => {};
const handleSecondaryAction = () => {};

const modalStoryMetadata = {
    title: "UI/Modal",
    component: Modal,
    tags: ["autodocs"],
    parameters: {
        layout: "fullscreen",
    },
    args: {
        isOpen: true,
        onClose: handleClose,
    },
};

export const SuccessFeedback = {
    args: {
        icon: <CheckCircle />,
        title: "Action completed",
        description:
            "Your changes have been saved successfully.",
        note: "This is an optional supporting note.",
        noteIcon: <Clock />,
        noteIconColor: "#2563eb",
        primaryBtnLbl: "Continue",
        primaryBtnClick: handlePrimaryAction,
        fullWidth: true,
    },
};

export const ActionConfirmation = {
    args: {
        icon: <Info />,
        title: "Confirm action",
        description: "Do you want to continue with this action?",
        primaryBtnLbl: "Confirm",
        primaryBtnClick: handlePrimaryAction,
        secondaryBtnLbl: "Cancel",
        secondaryBtnClick: handleSecondaryAction,
    },
};

export const DeleteConfirmation = {
    args: {
        icon: <ShieldAlert />,
        iconColor: "#dc2626",
        title: "Remove this item?",
        description:
            "This action cannot be undone. Confirm only if you are sure.",
        primaryBtnLbl: "Remove",
        primaryBtnClick: handlePrimaryAction,
        primaryBtnVariant: "danger",
        secondaryBtnLbl: "Keep",
        secondaryBtnClick: handleSecondaryAction,
        secondaryBtnVariant: "outline",
    },
};

export const WarningActions = {
    args: {
        icon: <AlertTriangle />,
        iconColor: "#d97706",
        title: "Review before continuing",
        description: "Please check the information before proceeding.",
        primaryBtnLbl: "Proceed",
        primaryBtnClick: handlePrimaryAction,
        primaryBtnVariant: "warningSoft",
        secondaryBtnLbl: "Go back",
        secondaryBtnClick: handleSecondaryAction,
        secondaryBtnVariant: "neutralSoft",
        fullWidth: true,
        btnDirection: "col",
    },
};

export const LongContentModal = {
    args: {
        icon: <Info />,
        title: "Additional information",
        description:
            "Use this layout when the user needs more context before choosing what to do. Longer supporting text can explain the situation, describe relevant details, or clarify the consequences of an action.",
        note: "Supporting note for an important detail.",
        noteIcon: <Info />,
        primaryBtnLbl: "Continue",
        primaryBtnClick: handlePrimaryAction,
        secondaryBtnLbl: "Cancel",
        secondaryBtnClick: handleSecondaryAction,
    },
};

export default modalStoryMetadata;
