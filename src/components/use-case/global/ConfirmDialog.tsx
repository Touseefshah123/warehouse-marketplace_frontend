"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useState } from "react";

export interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: string;
    description?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    /** Render the confirm button in a destructive (red) style. */
    destructive?: boolean;
    /** Disable actions while the underlying mutation is in flight. */
    loading?: boolean;
    /** Collect a free-text reason (e.g. rejection reason) before confirming. */
    withReason?: boolean;
    reasonLabel?: string;
    reasonPlaceholder?: string;
    reasonRequired?: boolean;
    /** Receives the trimmed reason when `withReason` is set, otherwise undefined. */
    onConfirm: (reason?: string) => void;
}

const ConfirmDialog = ({
    open,
    onOpenChange,
    title,
    description,
    confirmLabel = "Confirm",
    cancelLabel = "Cancel",
    destructive = false,
    loading = false,
    withReason = false,
    reasonLabel = "Reason",
    reasonPlaceholder = "Add a note…",
    reasonRequired = false,
    onConfirm,
}: ConfirmDialogProps) => {
    const [reason, setReason] = useState("");

    // Reset the field each time the dialog (re)opens — handled during render so it
    // also covers programmatic closes (after confirm), which don't fire onOpenChange.
    const [wasOpen, setWasOpen] = useState(open);
    if (open !== wasOpen) {
        setWasOpen(open);
        if (open) setReason("");
    }

    const reasonInvalid = withReason && reasonRequired && !reason.trim();

    const confirmClasses = destructive
        ? "bg-red-600 hover:bg-red-700"
        : "bg-[#0a6847] hover:bg-[#085a35]";

    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px]" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-xl focus:outline-none">
                    <Dialog.Title className="text-lg font-bold text-slate-900">
                        {title}
                    </Dialog.Title>
                    {description && (
                        <Dialog.Description className="mt-2 text-sm text-slate-500">
                            {description}
                        </Dialog.Description>
                    )}

                    {withReason && (
                        <div className="mt-4">
                            <label className="mb-1 block text-sm font-medium text-slate-700">
                                {reasonLabel}
                                {reasonRequired && <span className="text-red-500"> *</span>}
                            </label>
                            <textarea
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder={reasonPlaceholder}
                                rows={3}
                                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-[#0a6847] focus:outline-none focus:ring-1 focus:ring-[#0a6847]"
                            />
                        </div>
                    )}

                    <div className="mt-6 flex justify-end gap-3">
                        <Dialog.Close asChild>
                            <button
                                type="button"
                                disabled={loading}
                                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50"
                            >
                                {cancelLabel}
                            </button>
                        </Dialog.Close>
                        <button
                            type="button"
                            disabled={loading || reasonInvalid}
                            onClick={() => onConfirm(withReason ? reason.trim() : undefined)}
                            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-50 ${confirmClasses}`}
                        >
                            {loading ? "Working…" : confirmLabel}
                        </button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default ConfirmDialog;
