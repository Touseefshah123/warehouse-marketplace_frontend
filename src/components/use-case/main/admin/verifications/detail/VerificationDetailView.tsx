"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BackButton from "@/components/common/BackButton";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";
import { EmptyState } from "@/components/use-case/global/EmptyState";
import { ManagerAccountCard } from "./ManagerAccountCard";
import { BusinessInfoCard } from "./BusinessInfoCard";
import { SummaryCard } from "./SummaryCard";
import { QuickStatsCard } from "./QuickStatsCard";
import { SubmittedDocumentsSection } from "./SubmittedDocumentsSection";
import {
  DocumentViewerModal,
  type DocumentDetails,
} from "../modals/DocumentViewerModal";
import { ApproveSuccessModal } from "../modals/ApproveSuccessModal";
import { RejectReasonModal } from "../modals/RejectReasonModal";
import { RejectSuccessModal } from "../modals/RejectSuccessModal";
import {
  useVerificationDetail,
  useVerifyUser,
} from "@/hooks/admin/verification";
import { formatDate } from "@/lib/helpers/format";
import { getUrlExtension } from "@/lib/helpers/cloudinary";
import type { DocumentCardData } from "../shared/DocumentCard";
import type {
  VerificationDocuments,
  VerificationManagerDetails,
  VerificationBusinessInfo,
} from "@/api/admin/verification.api";

/** Human label for a document's file type, derived from its URL extension. */
function fileTypeLabel(url?: string): string {
  const ext = url ? getUrlExtension(url) : "";
  return ext ? ext.toUpperCase() : "Document";
}

function buildDocumentCards(
  docs: VerificationDocuments,
  status: string,
  rejectionReason: string | null,
): DocumentCardData[] {
  const result: DocumentCardData[] = [];
  const shared = { status, rejectionReason };

  if (docs.iqama) {
    result.push({
      id: "iqama",
      title: "Manager National ID / Iqama",
      submittedDate: formatDate(docs.iqama.submittedAt),
      fileSize: fileTypeLabel(docs.iqama.imageUrl ?? undefined),
      previewUrl: docs.iqama.imageUrl ?? undefined,
      documentType: "INDIVIDUAL",
      ...shared,
    });
  }

  if (docs.citizen) {
    result.push({
      id: "citizen",
      title: "Citizen ID",
      submittedDate: formatDate(docs.citizen.submittedAt),
      fileSize: fileTypeLabel(docs.citizen.imageUrl ?? undefined),
      previewUrl: docs.citizen.imageUrl ?? undefined,
      documentType: "INDIVIDUAL",
      ...shared,
    });
  }

  if (docs.visa) {
    result.push({
      id: "visa",
      title: "Visa / Passport",
      submittedDate: formatDate(docs.visa.submittedAt),
      fileSize: fileTypeLabel(docs.visa.passportImageUrl ?? undefined),
      previewUrl: docs.visa.passportImageUrl ?? undefined,
      documentType: "INDIVIDUAL",
      ...shared,
    });
  }

  if (docs.tradeLicense) {
    result.push({
      id: "tradeLicense",
      title: "Company Trade License",
      submittedDate: formatDate(docs.tradeLicense.submittedAt),
      fileSize: fileTypeLabel(docs.tradeLicense.imageUrl ?? undefined),
      previewUrl: docs.tradeLicense.imageUrl ?? undefined,
      documentType: "BUSINESS",
      ...shared,
    });
  }

  return result;
}

function buildDocumentDetails(
  docId: string,
  docs: VerificationDocuments,
  manager: VerificationManagerDetails | null,
  business: VerificationBusinessInfo | null,
): DocumentDetails {
  if (docId === "iqama" && docs.iqama) {
    return {
      documentType: "INDIVIDUAL",
      fullName: docs.iqama.fullName ?? manager?.name,
      iqamaNumber: docs.iqama.iqamaNumber,
      dateOfBirth: docs.iqama.dateOfBirth,
      submittedDate: formatDate(docs.iqama.submittedAt),
      expiryDate: docs.iqama.expiryDate,
    };
  }
  if (docId === "citizen" && docs.citizen) {
    return {
      documentType: "INDIVIDUAL",
      fullName: manager?.name,
      iqamaNumber: docs.citizen.citizenId,
      submittedDate: formatDate(docs.citizen.submittedAt),
    };
  }
  if (docId === "visa" && docs.visa) {
    return {
      documentType: "INDIVIDUAL",
      fullName: manager?.name,
      iqamaNumber: docs.visa.passportNumber,
      submittedDate: formatDate(docs.visa.submittedAt),
    };
  }
  if (docId === "tradeLicense" && docs.tradeLicense) {
    return {
      documentType: "BUSINESS",
      companyName: business?.legalName,
      ownerName: manager?.name,
      registrationNumber: manager?.commercialRegNumber,
      submittedDate: formatDate(docs.tradeLicense.submittedAt),
    };
  }
  return { documentType: "INDIVIDUAL" };
}

interface VerificationDetailViewProps {
  userId: string;
}

export const VerificationDetailView = ({
  userId,
}: VerificationDetailViewProps) => {
  const router = useRouter();
  const { data, isLoading, isError, error, refetch } =
    useVerificationDetail(userId);
  const { mutate: verifyUser, isPending } = useVerifyUser();

  const [selectedDoc, setSelectedDoc] = useState<DocumentCardData | null>(null);
  const [showApproveSuccess, setShowApproveSuccess] = useState(false);
  const [showRejectReason, setShowRejectReason] = useState(false);
  const [showRejectSuccess, setShowRejectSuccess] = useState(false);

  if (isLoading) return <DetailsViewSkeleton />;
  if (isError)
    return (
      <EmptyState
        variant="error-empty"
        title="Couldn't load verification"
        description={error?.message ?? "Something went wrong."}
        ctaLabel="Retry"
        onCtaClick={() => refetch()}
      />
    );
  if (!data) return null;

  const isVerified = data.summary.status === "Verified";
  const isRejected =
    data.summary.status === "Rejected" ||
    data.summary.status === "Not Verified";
  const documentCards = buildDocumentCards(
    data.documents,
    data.summary.status,
    data.summary.rejectionReason,
  );

  const handleProceedToVerify = () => setSelectedDoc(documentCards[0] ?? null);
  const handleCloseModal = () => setSelectedDoc(null);

  const handleApprove = () => {
    verifyUser(
      { userId: data.id, isVerified: true },
      {
        onSuccess: () => {
          handleCloseModal();
          setShowApproveSuccess(true);
        },
      },
    );
  };

  const handleReject = () => {
    handleCloseModal();
    setShowRejectReason(true);
  };

  const handleRejectDone = (reason: string) => {
    verifyUser(
      { userId: data.id, isVerified: false, rejectionReason: reason },
      {
        onSuccess: () => {
          setShowRejectReason(false);
          setShowRejectSuccess(true);
        },
      },
    );
  };

  return (
    <>
      <div className="space-y-6 pb-10">
        {/* Header */}
        <div className="flex items-center gap-2">
          <BackButton href="/admin/verifications" />
          <h1 className="text-[24px] font-bold leading-[32px] text-[#006747]">
            {data.name}
          </h1>
        </div>

        {/* Main content */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left column */}
          <div className="flex-1 space-y-6 w-full min-w-0">
            <div className="flex flex-col sm:flex-row gap-4">
              {data.managerDetails && (
                <div className="flex-1 min-w-0">
                  <ManagerAccountCard
                    name={data.managerDetails.name}
                    type={data.managerDetails.type}
                    workEmail={data.managerDetails.email}
                    commercialRegNumber={
                      data.managerDetails.commercialRegNumber
                    }
                  />
                </div>
              )}
              {data.businessInfo && (
                <div className="flex-1 min-w-0">
                  <BusinessInfoCard
                    legalName={data.businessInfo.legalName}
                    businessType={data.businessInfo.businessType}
                    countryOfReg={data.businessInfo.countryOfReg}
                    website={data.businessInfo.website}
                  />
                </div>
              )}
            </div>
            <SubmittedDocumentsSection
              documents={documentCards}
              onDocumentClick={setSelectedDoc}
            />
          </div>

          {/* Right column */}
          <div className="w-full lg:w-[368px] shrink-0 space-y-4">
            <SummaryCard
              submittedDate={formatDate(data.summary.submittedAt)}
              type={data.summary.type}
              status={data.summary.status}
              onProceedToVerify={handleProceedToVerify}
            />
            {isVerified && data.quickStats && (
              <QuickStatsCard
                allocated={data.quickStats.allocated}
                currentlyUsed={data.quickStats.currentlyUsed}
                availableWithinBooking={data.quickStats.availableWithinBooking}
              />
            )}
          </div>
        </div>
      </div>

      {/* Modals */}
      {selectedDoc && (
        <DocumentViewerModal
          isOpen={!!selectedDoc}
          onClose={handleCloseModal}
          title={selectedDoc.title}
          images={selectedDoc.previewUrl ? [selectedDoc.previewUrl] : []}
          details={buildDocumentDetails(
            selectedDoc.id,
            data.documents,
            data.managerDetails,
            data.businessInfo,
          )}
          onApprove={handleApprove}
          onReject={handleReject}
          isLoading={isPending}
          isVerified={isVerified}
          isRejected={isRejected}
        />
      )}

      <ApproveSuccessModal
        isOpen={showApproveSuccess}
        onDone={() => {
          setShowApproveSuccess(false);
          router.push("/admin/verifications");
        }}
      />

      <RejectReasonModal
        isOpen={showRejectReason}
        onClose={() => setShowRejectReason(false)}
        onDone={handleRejectDone}
      />

      <RejectSuccessModal
        isOpen={showRejectSuccess}
        onDone={() => {
          setShowRejectSuccess(false);
          router.push("/admin/verifications");
        }}
      />
    </>
  );
};
