"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";

type StepTransitionProps = {
  children: React.ReactNode;
  stepKey: number;
  direction: number; // 1 for forward, -1 for backward
};

const variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 20 : -20, // Slide in from right if forward, left if back
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 20 : -20, // Slide out to right if back, left if forward
    opacity: 0,
  }),
};

const StepTransition = ({
  children,
  stepKey,
  direction,
}: StepTransitionProps) => {
  return (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={stepKey}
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
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default StepTransition;

// "use client";

// import React from "react";
// import { motion, AnimatePresence } from "framer-motion";

// type StepTransitionProps = {
//   children: React.ReactNode;
//   stepKey: number | string; // Unique key for the current step
// };

// const StepTransition = ({ children, stepKey }: StepTransitionProps) => {
//   return (
//     <AnimatePresence mode="wait">
//       <motion.div
//         key={stepKey}
//         initial={{ opacity: 0, x: 20 }} // Starts slightly to the right
//         animate={{ opacity: 1, x: 0 }} // Slides into center
//         exit={{ opacity: 0, x: -20 }} // Slides out to the left
//         transition={{ duration: 0.4, ease: "easeInOut" }}
//         className="w-full flex justify-center"
//       >
//         {children}
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default StepTransition;
