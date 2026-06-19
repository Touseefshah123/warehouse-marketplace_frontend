"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";

const REJECTION_REASONS = [
  "Manager National ID / Iqama unclear",
  "Duplicate identity",
  "Suspected fraud",
  "Invalid document",
];

export interface RejectReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDone: (reason: string) => void;
}

export const RejectReasonModal = ({
  isOpen,
  onClose,
  onDone,
}: RejectReasonModalProps) => {
  const [selected, setSelected] = useState(REJECTION_REASONS[0]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 focus:outline-none flex flex-col gap-6"
          style={{
            width: "360px",
            maxWidth: "calc(100vw - 32px)",
            borderRadius: "24px",
            background: "#FFFFFF",
            padding: "24px",
            boxShadow: "0px 25px 50px -12px #00000040",
          }}
        >
          <Dialog.Title className="sr-only">Reject Verification</Dialog.Title>

          {/* Header */}
          <div className="flex items-center justify-between">
            <h2
              className="text-[24px] font-bold leading-[32px] flex-1 text-center"
              style={{ color: "#006747" }}
            >
              Reject Verification
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 transition-colors hover:bg-gray-50 shrink-0"
              style={{ boxShadow: "0px 1px 2px 0px #0000001A" }}
            >
              <Image
                src="/auth/register/x.svg"
                alt="Close"
                width={16}
                height={16}
              />
            </button>
          </div>

          {/* Body */}
          <div className="flex flex-col gap-4">
            <p
              className="text-[16px] font-normal leading-[24px] text-center"
              style={{ color: "#111111" }}
            >
              Choose a reason for rejection.
            </p>

            {/* Radio options */}
            <div className="flex flex-col gap-3">
              {REJECTION_REASONS.map((reason) => {
                const isSelected = selected === reason;
                return (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setSelected(reason)}
                    className="flex items-center gap-3 text-left"
                  >
                    {/* Custom radio */}
                    <span
                      className="shrink-0 rounded-full flex items-center justify-center"
                      style={{
                        width: "16.67px",
                        height: "16.67px",
                        border: `1.5px solid ${isSelected ? "#006747" : "#1A2B23"}`,
                      }}
                    >
                      {isSelected && (
                        <span
                          className="rounded-full"
                          style={{
                            width: "8px",
                            height: "8px",
                            background: "#006747",
                          }}
                        />
                      )}
                    </span>
                    <span
                      className="text-[14px] font-medium leading-[20px] text-[#1A2B23]"
                    >
                      {reason}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Done button */}
          <button
            type="button"
            onClick={() => onDone(selected)}
            className="w-full h-[40px] rounded-[10px] text-[14px] font-medium leading-[20px] text-white transition-opacity hover:opacity-90"
            style={{
              background: "#006747",
              boxShadow: "0px 1px 2px 0px #0000001A",
              paddingLeft: "24px",
              paddingRight: "24px",
            }}
          >
            Done
          </button>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
