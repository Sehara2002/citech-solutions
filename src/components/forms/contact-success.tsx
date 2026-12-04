"use client";

import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";

export function ContactSuccess() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="border border-signal bg-wash/40 p-8 rounded-sm"
      role="status"
    >
      <p className="annotation text-signal">Inquiry received</p>
      <p className="display-md mt-3">Thank you for contacting CITECH.</p>
      <p className="mt-3 text-sm text-graphite">
        We have received your inquiry and will reply within 1 working day.
      </p>
    </motion.div>
  );
}
