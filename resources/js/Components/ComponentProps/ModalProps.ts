import { ButtonVariant } from "./ButtonProps";

import { CSSProperties, ReactElement } from "react";

type ModalIconProps = {
    size?: number;
    style?: CSSProperties;
};

export interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    icon?: ReactElement<ModalIconProps>;
    iconColor?: string;
    title?: string;
    description?: React.ReactNode;
    note?: string;
    noteIcon?: ReactElement<ModalIconProps>;
    noteIconColor?: string;
    primaryLabel?: string;
    primaryOnClick?: () => void;
    primaryBtnVariant?: ButtonVariant;
    secondaryLabel?: string;
    secondaryOnClick?: () => void;
    secondaryBtnVariant?: ButtonVariant;
    btnLayout?: "center" | "right";
    btnDirection?: "row" | "col";
    fullWidth?: boolean;
}
