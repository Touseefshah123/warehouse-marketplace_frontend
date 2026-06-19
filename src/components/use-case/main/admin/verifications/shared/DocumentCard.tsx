"use client";

import { cloudinaryPdfPreviewUrl } from "@/lib/helpers/cloudinary";

export interface DocumentCardData {
  id: string;
  title: string;
  submittedDate: string;
  fileSize: string;
  previewUrl?: string;
  documentType: "INDIVIDUAL" | "BUSINESS";
  status?: string;
  rejectionReason?: string | null;
}

interface DocumentCardProps {
  document: DocumentCardData;
  onClick: (document: DocumentCardData) => void;
}

export const DocumentCard = ({ document, onClick }: DocumentCardProps) => {
  const isRejected = document.status === "Rejected" || document.status === "Not Verified";

  return (
    <button
      type="button"
      onClick={() => onClick(document)}
      className="flex flex-col gap-2 text-left transition-opacity hover:opacity-90 active:opacity-75"
      style={{
        width: "282px",
        borderRadius: "24px",
        border: "1px solid #DDDDDD",
        padding: "12px",
      }}
    >
      {/* Document preview image */}
      <div
        className="relative w-full overflow-hidden rounded-xl bg-[#F4F7F6]"
        style={{ height: "190px" }}
      >
        {document.previewUrl ? (
          <>
            <img
              src={cloudinaryPdfPreviewUrl(document.previewUrl)}
              alt={document.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = "none";
                const fallback = e.currentTarget
                  .nextElementSibling as HTMLElement | null;
                if (fallback) fallback.style.display = "flex";
              }}
            />
            <div className="absolute inset-0 w-full h-full items-center justify-center hidden">
              <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                className="text-gray-300"
              >
                <path
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="14 2 14 8 20 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              className="text-gray-300"
            >
              <path
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points="14 2 14 8 20 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}

        {/* Status badge overlay */}
        {document.status && (
          <span
            className="absolute top-2 right-2 text-[12px] font-medium leading-[16px] text-white rounded-full px-2 py-[2px]"
            style={{ background: isRejected ? "#EF4444" : "#006747" }}
          >
            {document.status}
          </span>
        )}
      </div>

      {/* Card info */}
      <div className="flex flex-col gap-1 px-1">
        <p className="text-[14px] font-bold leading-[20px] text-[#1A2B23]">
          {document.title}
        </p>
        <p className="text-[12px] font-normal leading-[16px] text-[#6B7280]">
          Submitted Date: {document.submittedDate}
        </p>
        <p className="text-[12px] font-medium leading-[16px] text-[#006747]">
          {document.fileSize}
        </p>
        {isRejected && document.rejectionReason && (
          <p className="text-[12px] font-medium leading-[16px] text-[#E78300]">
            Reason: {document.rejectionReason}
          </p>
        )}
      </div>
    </button>
  );
};
