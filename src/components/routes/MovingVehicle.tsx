"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MovingVehicleProps {
  xPercent: number;
  yPercent: number;
}

export function MovingVehicle({ xPercent, yPercent }: MovingVehicleProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.g
      animate={{ x: xPercent * 6.4, y: yPercent * 2.8 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 120, damping: 20 }
      }
    >
      <circle r="15" fill="rgba(35, 107, 254, 0.25)" />
      <circle r="8" fill="#236BFE" stroke="#FFFFFF" strokeWidth="2.5" />
    </motion.g>
  );
}
