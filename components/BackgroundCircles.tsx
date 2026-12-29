import React from "react";
import { motion } from "framer-motion";

function BackgroundCircles() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        scale: [0.95, 1],
        opacity: [0.4, 1],
      }}
      transition={{ duration: 1.5 }}
      className="pointer-events-none absolute inset-0 flex justify-center items-center"
    >
      <div className="absolute border rounded-full border-teal-400/25 h-[260px] w-[260px] animate-ping" />
      <div className="absolute border rounded-full border-slate-300/40 h-[360px] w-[360px]" />
      <div className="absolute border rounded-full border-teal-400/20 h-[500px] w-[500px] animate-pulse" />
      <div className="absolute border rounded-full border-slate-300/35 h-[640px] w-[640px]" />
    </motion.div>
  );
}

export default BackgroundCircles;
