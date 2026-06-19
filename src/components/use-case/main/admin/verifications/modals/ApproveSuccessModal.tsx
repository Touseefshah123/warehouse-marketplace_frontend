"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";

export interface ApproveSuccessModalProps {
  isOpen: boolean;
  onDone: () => void;
}

export const ApproveSuccessModal = ({
  isOpen,
  onDone,
}: ApproveSuccessModalProps) => {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onDone()}>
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
          <Dialog.Title className="sr-only">Verification Approved</Dialog.Title>

          {/* Close button */}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onDone}
              className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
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
          <div className="flex flex-col items-center gap-6">
            {/* Check icon */}
            <div
              className="flex items-center justify-center rounded-full"
              style={{
                width: "72px",
                height: "72px",
                border: "5px solid #006747",
              }}
            >
              <Image
                src="/auth/register/circle-check-big.svg"
                alt="Verified"
                width={36}
                height={36}
              />
            </div>

            {/* Text */}
            <div className="flex flex-col items-center gap-2 text-center">
              <h2
                className="text-[24px] font-bold leading-[32px]"
                style={{ color: "#006747" }}
              >
                Verification Approved
              </h2>
              <p className="text-[16px] font-normal leading-[24px] text-[#1A2B23]">
                The user&apos;s identity has been successfully verified.
              </p>
            </div>

            {/* Done button */}
            <button
              type="button"
              onClick={onDone}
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
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
