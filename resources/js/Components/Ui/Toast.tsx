import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

import { Icon } from "./Icon";

// Utils
import { toastType } from "@/Utils/toast.config";

// Animations
import { fadeInRight } from "@/Animations/animations";

// Component Props
import type {
    ToastActions,
    ToastProviderProps,
    ToastProps as ToastItem,
    ToastType,
} from "../ComponentProps/ToastProps";

const DEFAULT_TOAST_DURATION = 5000;
const TOAST_MIN_INTERVAL = 1500;

type ToastComponentProps = ToastItem & { onClose: () => void };

// 🌟 全局 Keyframes 样式注入组件
const ProgressKeyframes = () => (
    <style>{`
        @keyframes toastProgressShrink {
            from { width: 100%; }
            to { width: 0%; }
        }
    `}</style>
);

/**
 * 💡 自定义 Hook：管理可暂停、可固定的倒计时逻辑
 */
const usePauseableTimer = ({
    duration,
    isPaused,
    isPinned,
    onExpire,
}: {
    duration: number;
    isPaused: boolean;
    isPinned: boolean;
    onExpire: () => void;
}) => {
    const remainingTimeRef = useRef(duration);
    const startedAtRef = useRef<number | null>(null);
    const timerRef = useRef<number | null>(null);
    const onExpireRef = useRef(onExpire);

    // 随时保持最新的回调函数引用，避免闭包陷阱
    useEffect(() => {
        onExpireRef.current = onExpire;
    }, [onExpire]);

    useEffect(() => {
        remainingTimeRef.current = duration;
    }, [duration]);

    useEffect(() => {
        if (duration <= 0 || isPaused || isPinned) return;

        startedAtRef.current = Date.now();
        timerRef.current = window.setTimeout(() => {
            timerRef.current = null;
            startedAtRef.current = null;
            onExpireRef.current();
        }, remainingTimeRef.current);

        return () => {
            if (timerRef.current === null) return;

            window.clearTimeout(timerRef.current);
            timerRef.current = null;

            if (startedAtRef.current !== null) {
                const elapsedTime = Date.now() - startedAtRef.current;
                remainingTimeRef.current = Math.max(
                    0,
                    remainingTimeRef.current - elapsedTime,
                );
                startedAtRef.current = null;
            }
        };
    }, [duration, isPaused, isPinned]);
};

// 优先使用 Web API 生成标准 UUID
const createToastId = () => {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
};

/**
 * ✅ 2. 单个 Toast 项组件
 */
export const Toast = ({
    message,
    type,
    duration,
    onClose,
}: ToastComponentProps) => {
    const config = toastType[type];
    const ToastIcon = config.icon;
    const [isHovered, setIsHovered] = useState(false);
    const [isPinned, setIsPinned] = useState(false);

    // 使用抽离后的倒计时 Hook
    usePauseableTimer({
        duration,
        isPaused: isHovered,
        isPinned,
        onExpire: onClose,
    });

    // 点击固定逻辑
    const handlePin = useCallback(() => {
        setIsPinned(true);
    }, []);

    // 支持键盘 Enter / Space 操作 (a11y)
    const handleKeyDown = useCallback(
        (event: KeyboardEvent<HTMLDivElement>) => {
            if (event.key !== "Enter" && event.key !== " ") return;

            event.preventDefault();
            handlePin();
        },
        [handlePin],
    );

    const handleCloseClick = (event: MouseEvent<HTMLButtonElement>) => {
        event.stopPropagation();
        onClose();
    };

    return (
        <motion.div
            role={config.role}
            aria-live={config.role === "alert" ? "assertive" : "polite"}
            tabIndex={0}
            layout="position"
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handlePin}
            onKeyDown={handleKeyDown}
            className={`
                relative w-full max-w-sm overflow-hidden
                rounded-[22px] bg-white
                border ${config.borderColor}
                shadow-md shadow-slate-100/80
                pointer-events-auto cursor-pointer select-none
                focus:outline-none focus:ring-2 focus:ring-slate-300
                transition-shadow duration-200
                ${isPinned ? "ring-2 ring-slate-200/80 shadow-lg" : ""}
            `}
        >
            {/* 卡片内容区 */}
            <div className="flex items-center gap-3.5 px-4 py-3">
                {/* 胶囊状图标衬底 */}
                <div className="flex-shrink-0">
                    <div
                        className={`
                            w-6 h-6 rounded-full p-1
                            flex items-center justify-center
                            ${config.iconCircleBg} bg-opacity-20
                        `}
                    >
                        <ToastIcon
                            className={`w-4 h-4 ${config.iconColor}`}
                        />
                    </div>
                </div>

                {/* 消息文本 */}
                <div className="flex-1 min-w-0">
                    <p
                        className={`text-sm font-semibold ${config.textColor} leading-snug`}
                    >
                        {message}
                    </p>
                </div>

                {/* 关闭按钮 */}
                <button
                    type="button"
                    aria-label="Close notification"
                    onClick={handleCloseClick}
                    className="flex-shrink-0 p-1 rounded-lg hover:bg-slate-100 active:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors focus:outline-none focus:ring-1 focus:ring-slate-300"
                >
                    <Icon icon={FaTimes} className="w-4 h-4" />
                </button>
            </div>

            {/* 倒计时进度条 */}
            {duration > 0 && !isPinned && (
                <div
                    className="w-full relative overflow-hidden h-[3px]"
                    style={{ backgroundColor: config.progressTrackBg }}
                >
                    <div
                        style={{
                            height: "100%",
                            backgroundColor: config.progressFill,
                            animationName: "toastProgressShrink",
                            animationDuration: `${duration}ms`,
                            animationTimingFunction: "linear",
                            animationFillMode: "forwards",
                            animationPlayState: isHovered
                                ? "paused"
                                : "running",
                        }}
                    />
                </div>
            )}
        </motion.div>
    );
};

/**
 * ✅ 3. Toast 容器组件
 */
export const ToastContainer = ({
    toasts,
    dismissToast,
}: {
    toasts: ToastItem[];
    dismissToast: (id: string) => void;
}) => (
    <>
        <ProgressKeyframes />
        <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none p-1">
            <AnimatePresence mode="popLayout">
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        {...toast}
                        onClose={() => dismissToast(toast.id)}
                    />
                ))}
            </AnimatePresence>
        </div>
    </>
);

/**
 * ✅ 4. Context & Provider 模块封装
 */
const ToastContext = createContext<ToastActions | null>(null);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }

    return context;
};

export const ToastProvider = ({ children }: ToastProviderProps) => {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const lastToastTimeRef = useRef(0);

    const dismissToast = useCallback((id: string) => {
        setToasts((currentToasts) =>
            currentToasts.filter((toast) => toast.id !== id),
        );
    }, []);

    const showToast = useCallback(
        (
            message: string,
            type: ToastType,
            duration = DEFAULT_TOAST_DURATION,
        ) => {
            const now = Date.now();
            if (now - lastToastTimeRef.current < TOAST_MIN_INTERVAL) return;

            lastToastTimeRef.current = now;
            setToasts((currentToasts) => [
                ...currentToasts,
                { id: createToastId(), message, type, duration },
            ]);
        },
        [],
    );

    // 使用 useMemo 记忆 context 对象，防止不必要的子组件重渲染
    const contextValue = useMemo(
        () => ({ showToast, dismissToast }),
        [showToast, dismissToast],
    );

    return (
        <ToastContext.Provider value={contextValue}>
            {children}
            <ToastContainer toasts={toasts} dismissToast={dismissToast} />
        </ToastContext.Provider>
    );
};

export default ToastProvider;
