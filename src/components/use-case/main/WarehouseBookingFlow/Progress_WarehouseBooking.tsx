import { FC } from "react";

type IProps = {
  activeStep: number;
};

// Step 3 (OpsAndHandling) is skipped in the flow; wizard jumps from step 2 → step 4.
// Map wizard step numbers to display indices so the progress bar stays consistent.
const STEPS = [
  { id: 1, label: "Storage Requirements" },
  { id: 2, label: "Inventory Information" },
  { id: 4, label: "Review & Confirm" },
];

const Progress_WarehouseBooking: FC<IProps> = ({ activeStep }) => {
  const activeIndex = STEPS.findIndex((s) => s.id === activeStep);
  const progressWidth = `${(Math.max(0, activeIndex) / (STEPS.length - 1)) * 100}%`;

  return (
    <div className="w-full py-8">
      <div className="relative flex items-center justify-between max-w-4xl mx-auto px-10">
        {/* Background Grey Line */}
        <div className="absolute top-1/2 left-10 right-10 h-[2px] bg-slate-200 -translate-y-1/2 z-0" />

        {/* Active Green Line */}
        <div
          className="absolute top-1/2 left-0 h-[2px] bg-[#0a6847] -translate-y-1/2 z-0 transition-all duration-500 ease-in-out"
          style={{ width: progressWidth }}
        />

        {STEPS.map((step, idx) => {
          const isActive = step.id === activeStep;
          const isCompleted = idx < activeIndex;

          return (
            <div key={step.id} className="relative z-10 flex flex-col items-center">
              <div
                className={`w-6 h-6 rounded-full border-2 bg-white flex items-center justify-center transition-all duration-300 ${
                  isActive || isCompleted ? "border-[#0a6847]" : "border-slate-300"
                }`}
              >
                {(isActive || isCompleted) && (
                  <div className="w-3 h-3 rounded-full bg-[#0a6847] animate-in zoom-in duration-300" />
                )}
              </div>
              <div
                className={`absolute top-8 whitespace-nowrap text-center left-1/2 -translate-x-1/2 ${
                  isActive ? "block" : "hidden sm:block"
                }`}
              >
                <span
                  className={`text-xs font-medium transition-colors duration-300 ${
                    isActive ? "text-[#0a6847] font-bold" : "text-slate-500"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Progress_WarehouseBooking;
