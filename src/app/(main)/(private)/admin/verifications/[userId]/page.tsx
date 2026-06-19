import { VerificationDetailView } from "@/components/use-case/main/admin/verifications/detail/VerificationDetailView";

const VerificationDetailPage = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}) => {
  const { userId } = await params;
  return <VerificationDetailView userId={userId} />;
};

export default VerificationDetailPage;
