import React from "react";

import {
    ToastProvider,
    useToast,
} from "../../resources/js/Components/Ui/Toast";
import type { ToastType } from "../../resources/js/Components/ComponentProps/ToastProps";

const toastStoryMetadata = {
    title: "UI/Toast",
    component: ToastProvider,
    tags: ["autodocs"],
    parameters: {
        layout: "center",
    },
};

const ToastPreset = ({
    message,
    type,
    duration,
}: {
    message: string;
    type: ToastType;
    duration?: number;
}) => {
    const { showToast } = useToast();

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 p-8">
            <button
                type="button"
                onClick={() => showToast(message, type, duration)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700"
            >
                Show {type} notification
            </button>
        </div>
    );
};

const renderPreset =
    (message: string, type: ToastType, duration?: number) => () => (
        <ToastProvider>
            <ToastPreset message={message} type={type} duration={duration} />
        </ToastProvider>
    );

export const InfoNotification = {
    render: renderPreset("Here is some information for you.", "info"),
};

export const SuccessNotification = {
    render: renderPreset("Your changes have been saved.", "success"),
};

export const WarningNotification = {
    render: renderPreset("Please review this information.", "warning"),
};

export const ErrorNotification = {
    render: renderPreset("We couldn't complete your request.", "error"),
};

export const PersistentNotification = {
    render: renderPreset(
        "This notification stays until you close it.",
        "info",
        0,
    ),
};

export const LongMessage = {
    render: renderPreset(
        "This is a longer notification message to preview how the Toast component handles text that wraps across multiple lines.",
        "info",
    ),
};

export default toastStoryMetadata;
