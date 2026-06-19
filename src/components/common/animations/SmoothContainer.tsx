import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SmoothContainerProps {
  children: ReactNode;
}

const SmoothContainer = ({ children }: SmoothContainerProps) => {
  return (
    <motion.div
      layout
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className=""
    >
      {children}
    </motion.div>
  );
};

export default SmoothContainer;
