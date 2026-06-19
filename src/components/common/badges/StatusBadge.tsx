"use client";

export interface StatusConfig {
    className: string;
    label: string;
    description?: string;
}

export type StatusConfigMap = Record<string, StatusConfig>;

export const HANDLING_REQUEST_STATUS_CONFIG: StatusConfigMap = {
    PENDING: { className: "bg-orange-100 text-orange-700", label: "Pending", description: "Awaiting your review" },
    ACCEPTED: { className: "bg-slate-100 text-slate-600", label: "Accepted", description: "Approved and queued for processing" },
    IN_PROGRESS: { className: "bg-blue-100 text-blue-700", label: "In Progress", description: "Currently being processed" },
    READY: { className: "bg-green-100 text-green-700", label: "Ready", description: "Ready for customer pickup" },
    REJECTED: { className: "bg-red-100 text-red-700", label: "Rejected", description: "Request was declined" },
    COMPLETED: { className: "bg-[#0a6847]/85 text-white", label: "Completed", description: "Successfully finished" },
    CANCELLED: { className: "bg-slate-100 text-slate-500", label: "Cancelled", description: "Request was cancelled" },
};

const SIZE_CLASSES = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs",
} as const;

interface StatusBadgeProps {
    status: string;
    config?: StatusConfigMap;
    tooltip?: string;
    label?: string;
    size?: keyof typeof SIZE_CLASSES;
    className?: string;
}

const StatusBadge = ({
    status,
    config = HANDLING_REQUEST_STATUS_CONFIG,
    tooltip,
    label,
    size = "md",
    className = "",
}: StatusBadgeProps) => {
    const entry = config[status] ?? { className: "bg-slate-100 text-slate-500", label: status };
    const resolvedLabel = label ?? entry.label;
    const resolvedTooltip = tooltip ?? entry.description;

    return (
        <span
            title={resolvedTooltip}
            className={[
                "inline-flex items-center font-semibold rounded-full cursor-default",
                SIZE_CLASSES[size],
                entry.className,
                className,
            ].filter(Boolean).join(" ")}
        >
            {resolvedLabel}
        </span>
    );
};

export default StatusBadge;
