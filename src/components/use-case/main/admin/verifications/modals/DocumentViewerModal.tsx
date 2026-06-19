"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Download, FileText } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import {
  cloudinaryPdfPreviewUrl,
  isCloudinaryPdf,
} from "@/lib/helpers/cloudinary";

type FileKind = "image" | "pdf" | "other";

const IMAGE_EXTENSIONS = [
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "svg",
  "bmp",
  "avif",
];

/** Derive the file extension and kind from a (possibly signed) URL. */
const getFileInfo = (url: string): { ext: string; kind: FileKind } => {
  const path = url.split("?")[0].split("#")[0];
  const ext = path.includes(".")
    ? (path.split(".").pop() ?? "").toLowerCase()
    : "";

  if (IMAGE_EXTENSIONS.includes(ext)) return { ext, kind: "image" };
  if (ext === "pdf") return { ext, kind: "pdf" };
  // No extension (e.g. a bare signed URL) is most likely an inline image —
  // fall back to image rendering, which degrades to the placeholder on error.
  if (!ext) return { ext, kind: "image" };
  return { ext, kind: "other" };
};

interface IndividualDetails {
  documentType: "INDIVIDUAL";
  fullName?: string;
  iqamaNumber?: string;
  dateOfBirth?: string;
  submittedDate?: string;
  expiryDate?: string;
}

interface BusinessDetails {
  documentType: "BUSINESS";
  companyName?: string;
  ownerName?: string;
  registrationNumber?: string;
  submittedDate?: string;
  issueDate?: string;
  expiryDate?: string;
}

export type DocumentDetails = IndividualDetails | BusinessDetails;

export interface DocumentViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  images?: string[];
  details: DocumentDetails;
  onReject: () => void;
  onApprove: () => void;
  isLoading?: boolean;
  isVerified?: boolean;
  isRejected?: boolean;
}

const FieldInput = ({ label, value }: { label: string; value?: string }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[14px] font-medium leading-[20px] text-[#006747]">
      {label}
    </label>
    <div
      className="h-[36px] flex items-center px-3 rounded-md text-[14px] font-normal leading-[20px] text-[#1A2B23]"
      style={{ background: "#F4F7F6", border: "1px solid #DDDDDD" }}
    >
      {value || "—"}
    </div>
  </div>
);

const IndividualFields = ({ details }: { details: IndividualDetails }) => (
  <>
    <FieldInput label="Full Name" value={details.fullName} />
    <FieldInput label="Iqama Number" value={details.iqamaNumber} />
    <FieldInput label="Date of Birth" value={details.dateOfBirth} />
    <FieldInput label="Submitted Date" value={details.submittedDate} />
    <FieldInput label="Expiry Date" value={details.expiryDate} />
  </>
);

const BusinessFields = ({ details }: { details: BusinessDetails }) => (
  <>
    <FieldInput label="Company Name" value={details.companyName} />
    <FieldInput label="Owner Name" value={details.ownerName} />
    <FieldInput
      label="Registration Number"
      value={details.registrationNumber}
    />
    <FieldInput label="Submitted Date" value={details.submittedDate} />
    <FieldInput label="Issue Date" value={details.issueDate} />
    <FieldInput label="Expiry Date" value={details.expiryDate} />
  </>
);

const ActionButtons = ({
  onReject,
  onApprove,
  isLoading,
  isRejected,
}: {
  onReject: () => void;
  onApprove: () => void;
  isLoading: boolean;
  isRejected: boolean;
}) => (
  <div className="flex gap-2.5 lg:justify-end">
    <button
      type="button"
      onClick={isRejected ? undefined : onReject}
      disabled={isLoading || isRejected}
      className="flex-1 lg:flex-none lg:px-4 h-9 rounded-lg text-[13px] font-medium leading-[20px] text-[#F4F7F6] transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ background: "#E78300", boxShadow: "0px 1px 2px 0px #0000001A" }}
    >
      {isRejected ? "Rejected" : "Reject"}
    </button>
    {!isRejected && (
      <button
        type="button"
        onClick={onApprove}
        disabled={isLoading}
        className="flex-1 lg:flex-none lg:px-4 h-9 rounded-lg text-[13px] font-medium leading-[20px] text-[#F4F7F6] transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: "#006747", boxShadow: "0px 1px 2px 0px #0000001A" }}
      >
        {isLoading ? "Processing…" : "Approve"}
      </button>
    )}
  </div>
);

const EmptyDocIcon = () => (
  <div className="w-full h-full flex items-center justify-center text-gray-300">
    <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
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
);

/** Renders the active file by kind: image, PDF (inline), or a download card. */
const FilePreview = ({
  url,
  alt,
  ext,
}: {
  url: string;
  alt: string;
  ext: string;
}) => {
  const { kind } = getFileInfo(url);

  if (kind === "pdf") {
    // Cloudinary blocks raw PDF delivery, so render the first page as a JPG
    // (works regardless of the account setting). Other PDFs use an iframe.
    if (isCloudinaryPdf(url)) {
      return (
        <img
          src={cloudinaryPdfPreviewUrl(url)}
          alt={alt}
          className="w-full h-full object-contain"
        />
      );
    }
    return (
      <iframe
        src={`${url}#toolbar=0&navpanes=0`}
        title={alt}
        className="w-full h-full"
      />
    );
  }

  if (kind === "other") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#1A2B23] px-6 text-center">
        <FileText size={56} className="text-[#006747]" strokeWidth={1.5} />
        <p className="text-[14px] font-medium">
          {ext ? `${ext.toUpperCase()} file` : "Document"}
        </p>
        <p className="text-[12px] text-gray-500">
          Preview isn’t available for this file type. Use Download to view it.
        </p>
      </div>
    );
  }

  return (
    <>
      <img
        src={url}
        alt={alt}
        className="w-full h-full object-contain"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = "none";
          const placeholder = e.currentTarget
            .nextElementSibling as HTMLElement | null;
          if (placeholder) placeholder.style.display = "flex";
        }}
      />
      <div className="absolute inset-0 items-center justify-center hidden">
        <EmptyDocIcon />
      </div>
    </>
  );
};

export const DocumentViewerModal = ({
  isOpen,
  onClose,
  title,
  images = [],
  details,
  onReject,
  onApprove,
  isLoading = false,
  isVerified = false,
  isRejected = false,
}: DocumentViewerModalProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleDownload = async () => {
    const url = images[activeIndex];
    if (!url) return;
    const { ext } = getFileInfo(url);
    const baseName = `${title.replace(/\s+/g, "-")}-${activeIndex + 1}`;
    const fileName = ext ? `${baseName}.${ext}` : baseName;
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />

        <Dialog.Content
          className="fixed z-50 focus:outline-none bg-white flex flex-col
            inset-0 rounded-none
            lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2
            lg:rounded-[24px] lg:w-[1152px] lg:max-w-[calc(100vw-32px)] lg:max-h-[calc(100vh-48px)]"
          style={{
            boxShadow:
              "0px 4px 6px -4px #0000001A, 0px 10px 15px -3px #0000001A",
          }}
        >
          <Dialog.Title className="sr-only">{title}</Dialog.Title>

          <div className="flex items-center justify-between px-4 py-3 border-b border-[#EEEEEE] shrink-0 lg:hidden">
            <h2 className="text-[16px] font-bold leading-[24px] text-[#1A2B23] truncate pr-3">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 p-1 rounded-lg hover:bg-gray-100 transition-colors text-[#1A2B23]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto flex flex-col lg:flex-row lg:gap-6 lg:p-6">
            {/* Left panel — image viewer */}
            <div className="flex flex-col gap-3 lg:flex-1 min-w-0 p-4 lg:p-0">
              {/* Desktop: title + divider (hidden on mobile — shown in top bar) */}
              <div className="hidden lg:flex flex-col gap-3">
                <h2 className="text-[16px] font-bold leading-[24px] text-[#1A2B23]">
                  {title}
                </h2>
                <StyledDivider />
              </div>

              {/* Preview area (image / PDF / file card) with download button */}
              <div
                className="rounded-xl overflow-hidden bg-[#F4F7F6] flex items-center justify-center relative"
                style={{ height: "clamp(240px, 40vh, 420px)" }}
              >
                {images[activeIndex] ? (
                  <>
                    <FilePreview
                      url={images[activeIndex]}
                      alt={`${title} page ${activeIndex + 1}`}
                      ext={getFileInfo(images[activeIndex]).ext}
                    />
                    <button
                      type="button"
                      onClick={handleDownload}
                      className="absolute bottom-2 right-2 flex items-center gap-1 bg-white/90 hover:bg-white rounded-lg px-2 py-1 shadow-sm transition-colors text-[#006747] text-[12px] font-medium"
                      title="Download document"
                    >
                      <Download size={14} />
                      <span>Download</span>
                    </button>
                  </>
                ) : (
                  <EmptyDocIcon />
                )}
              </div>

              {images.length > 1 && (
                <div className="flex gap-2">
                  {images.map((src, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveIndex(i)}
                      className="rounded-lg overflow-hidden shrink-0 transition-opacity"
                      style={{
                        width: "72px",
                        height: "56px",
                        border:
                          i === activeIndex
                            ? "2px solid #006747"
                            : "1px solid #DDDDDD",
                        opacity: i === activeIndex ? 1 : 0.6,
                      }}
                    >
                      <img
                        src={src}
                        alt={`thumbnail ${i + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.opacity =
                            "0.3";
                        }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right panel — document details (desktop: includes action buttons) */}
            <div className="flex flex-col lg:justify-between w-full lg:w-[484px] lg:shrink-0 px-4 pb-4 lg:p-0">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[20px] font-bold leading-[28px] text-[#1A2B23]">
                  Documents Details
                </h3>
                {/* X close only on desktop — mobile uses the sticky header */}
                <button
                  type="button"
                  onClick={onClose}
                  className="hidden lg:flex p-1 rounded-lg hover:bg-gray-100 transition-colors text-[#1A2B23]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-3 flex-1">
                {details.documentType === "INDIVIDUAL" ? (
                  <IndividualFields details={details} />
                ) : (
                  <BusinessFields details={details} />
                )}
              </div>

              {/* Desktop action buttons — hidden for verified users */}
              {!isVerified && (
                <div className="hidden lg:block mt-6">
                  <ActionButtons
                    onReject={onReject}
                    onApprove={onApprove}
                    isLoading={isLoading}
                    isRejected={isRejected}
                  />
                </div>
              )}
            </div>
          </div>

          {/* ── Mobile sticky footer — hidden for verified users ── */}
          {!isVerified && (
            <div className="flex-shrink-0 px-4 py-3 border-t border-[#EEEEEE] lg:hidden">
              <ActionButtons
                onReject={onReject}
                onApprove={onApprove}
                isLoading={isLoading}
                isRejected={isRejected}
              />
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
