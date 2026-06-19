"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { DocumentCard, type DocumentCardData } from "../shared/DocumentCard";

interface SubmittedDocumentsSectionProps {
  documents: DocumentCardData[];
  onDocumentClick: (document: DocumentCardData) => void;
}

export const SubmittedDocumentsSection = ({
  documents,
  onDocumentClick,
}: SubmittedDocumentsSectionProps) => {
  return (
    <div
      className="bg-white rounded-[12px] p-3"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <h2 className="text-[20px] font-bold leading-[28px] text-[#1A2B23] mb-2">
        Submitted Documents
      </h2>
      <StyledDivider />
      <div className="flex flex-wrap gap-3 mt-3">
        {documents.map((doc) => (
          <DocumentCard
            key={doc.id}
            document={doc}
            onClick={onDocumentClick}
          />
        ))}
      </div>
    </div>
  );
};
