"use client";

import { useRef } from "react";
import {
  Progress_WarehouseBooking,
  Step1_StorageDetails,
  Step2_InventoryDetails,
  Step3_OpsAndHandling,
  Step4_ReviewBooking,
} from "@/lib/imports/components";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/redux/hooks";
import {
  selectCurrentStep,
  setStep as setReduxStep,
} from "@/redux/features/customer(buyer)/bookingSlice";

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 20 : -20,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 20 : -20,
    opacity: 0,
  }),
};

const Wizard_WarehouseBooking = () => {
  const dispatch = useDispatch();
  const currentStep = useAppSelector(selectCurrentStep);

  // Calculate direction synchronously during render so AnimatePresence
  // always receives the correct custom value on the same render cycle
  // as the key change — avoiding a second render that disrupts mode="wait".
  const prevStepRef = useRef(currentStep);
  const directionRef = useRef(0);

  if (prevStepRef.current !== currentStep) {
    directionRef.current = currentStep > prevStepRef.current ? 1 : -1;
    prevStepRef.current = currentStep;
  }

  const direction = directionRef.current;

  const handleBack = () => {
    if (currentStep === 4) {
      dispatch(setReduxStep(2));
    } else if (currentStep > 1) {
      dispatch(setReduxStep(currentStep - 1));
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1_StorageDetails />;
      case 2:
        return <Step2_InventoryDetails />;
      case 3:
        return <Step3_OpsAndHandling />;
      case 4:
        return <Step4_ReviewBooking />;
      default:
        return <Step1_StorageDetails />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 space-y-6 grow h-fit shadow-xl border border-slate-200">
      {/* Header */}
      <div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`p-2 rounded-lg transition-colors ${
              currentStep === 1
                ? "text-gray-300 cursor-not-allowed"
                : "text-primary hover:bg-primary/10"
            }`}
          >
            <ArrowLeft />
          </button>
          <h2 className="text-primary text-2xl font-bold">
            Book Warehouse Space
          </h2>
        </div>

        <Progress_WarehouseBooking activeStep={currentStep} />
      </div>

      {/* Step content — AnimatePresence directly here so renderStep() is co-located
          with key={currentStep}. This ensures the OLD step is correctly snapshotted
          for its exit animation instead of sharing children with the new motion.div. */}
      <div className="flex flex-col gap-8 items-center overflow-hidden">
        <div className="w-full flex justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.3 },
              }}
              className="w-full flex justify-center"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Wizard_WarehouseBooking;
