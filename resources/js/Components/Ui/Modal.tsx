import React from "react";

// component
import { Button } from "@/Components/Ui/Button";

// Component Props
import type { ModalProps } from "../ComponentProps/ModalProps";

export function Modal(props: ModalProps) {
    const {
        isOpen,
        onClose,
        icon,
        iconColor = "#22c55e",
        title,
        description,
        note,
        noteIcon,
        noteIconColor = "#3b82f6",
        primaryBtnLbl,
        primaryBtnClick,
        primaryBtnVariant = "success",
        secondaryBtnLbl = "",
        secondaryBtnClick,
        secondaryBtnVariant = "dangerOutline",
        btnLayout = "right",
        btnDirection = "row",
        fullWidth = false,
    } = props;

    if (!isOpen) return null;

    const hasPrimary = !!primaryBtnLbl;
    const hasSecondary = !!secondaryBtnLbl;
    const hasAnyButton = hasPrimary || hasSecondary;

    const handlePrimaryBtn = primaryBtnClick ?? onClose;
    const handleSecondaryBtn = secondaryBtnClick ?? onClose;

    // render modal icon element
    const modalIconElement = () => {
        if (!icon) return null;
        return React.cloneElement(icon, {
            size: 40,
            style: { color: iconColor },
        });
    };

    // render note icon element
    const noteIconElement = () => {
        if (!noteIcon) return null;
        return React.cloneElement(noteIcon, {
            size: 16,
            style: { color: noteIconColor },
        });
    };

    // Call justify class style
    const justifyClass = () => {
        if (fullWidth) return "flex-col";
        if (btnLayout === "center") return "justify-center";
        if (btnLayout === "right") return "justify-end";
        return "justify-end";
    };

    // render full width of the button
    const widthClass = () => {
        if (fullWidth) return "w-full";
        if (hasSecondary && !fullWidth) return "flex-1";
        return "";
    };

    // render btn direction either flex col or row
    const directionClass = () => {
        if (fullWidth || btnDirection === "col") return "flex-col";
        return "flex-row";
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
            <div className="w-full max-w-xl rounded-2xl bg-white shadow-2xl p-6 relative">
                {/* if there is a button applied to modal */}
                {!hasAnyButton && (
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                        aria-label="Close"
                    >
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                )}

                {/* render modal icon element */}
                {icon && (
                    <div className="flex justify-center mb-3">
                        {modalIconElement()}
                    </div>
                )}

                {/* render modal title */}
                {title && (
                    <h2 className="text-center text-2xl font-bold text-gray-900">
                        {title}
                    </h2>
                )}

                {/* render modal description */}
                {description && (
                    <p className="text-center mt-2 text-md text-gray-600 leading-relaxed">
                        {description}
                    </p>
                )}

                {/* render note icon element and description */}
                {note && (
                    <div className="flex items-center justify-center gap-2 mt-3 text-sm text-blue-500 font-bold">
                        {noteIconElement()}
                        <span>{note}</span>
                    </div>
                )}

                {/* render any button if button being passed as params*/}
                {hasAnyButton && (
                    <div
                        className={`mt-6 flex ${directionClass()} ${justifyClass()} gap-3`}
                    >
                        {/* if secondary button applied */}
                        {hasSecondary && (
                            <Button
                                type="button"
                                buttonText={secondaryBtnLbl}
                                onClick={handleSecondaryBtn}
                                size="sm"
                                variant={secondaryBtnVariant}
                                className={widthClass()}
                            />
                        )}

                        {/* render primary button */}
                        <Button
                            type="button"
                            buttonText={primaryBtnLbl}
                            onClick={handlePrimaryBtn}
                            size="sm"
                            variant={primaryBtnVariant}
                            className={widthClass()}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
