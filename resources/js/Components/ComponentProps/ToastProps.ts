import type { ReactNode } from "react";

import { toastType } from "@/Utils/toast.config";

export type ToastType = keyof typeof toastType;

export interface ToastProps {
    id: string;
    message: string;
    type: ToastType;
    duration: number;
}

export interface ToastActions {
    showToast: (message: string, type: ToastType, duration?: number) => void;
    dismissToast: (id: string) => void;
}

export interface ToastProviderProps {
    children: ReactNode;
}
