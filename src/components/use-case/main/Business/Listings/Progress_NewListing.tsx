"use client";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import CheckIcon from "@/components/common/icons/CheckIcon";

// Custom CheckIcon as requested
// const CheckIcon = () => (
//   <div className="flex items-center justify-center w-6 h-6 rounded-full border-2 border-[#0a6847] bg-white">
//     <Check size={14} className="text-[#0a6847] stroke-[3]" />
//   </div>
// );

// Icon for incomplete steps


const Progress_NewListing = () => {
  const pathname = usePathname();
  const router = useRouter();

  // Extract current step number from URL
  const currentStep = parseInt(pathname.split("/").pop() || "0", 10);

  // Define steps
  const steps = [
    { label: "Location Selection", step: 1 },
    { label: "Storage Details", step: 2 },
    { label: "Capacity & Availability", step: 3 },
    { label: "Pricing", step: 4 },
    { label: "Operations & SLAs", step: 5 },
    { label: "Media", step: 6 },
    { label: "Review & Publish", step: 7 },
  ];

  const handleBack = () => {
    if (currentStep > 1) {
      router.push(`/business/listings/new/${currentStep - 1}`);
    } else {
      router.back();
    }
  };

  return (
    <div className="flex flex-col gap-8 w-[220px]">
      {/* Header with Back Arrow */}
      <div className="flex items-center gap-4">
        <button
          onClick={handleBack}
          className="text-[#0a6847] hover:bg-primary/10 p-1 rounded-sm transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-2xl font-bold text-[#0a6847] tracking-tight">
          New Listing
        </h1>
      </div>

      {/* Stepper List */}
      <nav className="flex flex-col gap-6">
        {steps.map((step) => {
          const isCompleted = step.step < currentStep;
          const isCurrent = step.step === currentStep;

          return (
            <div
              key={step.step}
              className="flex items-center gap-4 group cursor-pointer"
              onClick={() => {
                if (step.step < currentStep) {
                  router.push(`/business/listings/new/${step.step}`);
                }
              }}
            >
              {/* Status Icon */}
              {isCompleted ? (
                <CheckIcon />
              ) : (
                <div
                  className={`w-5 h-5 rounded-full border-2 transition-colors ${isCurrent
                    ? "border-[#0a6847] bg-[#0a6847]"
                    : "border-[#0a6847] bg-transparent"
                    }`}
                />
              )}

              {/* Step Label */}
              <span
                className={`text-md font-medium transition-colors ${isCurrent || isCompleted
                  ? "text-slate-900"
                  : "text-slate-500"
                  }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Progress_NewListing;
