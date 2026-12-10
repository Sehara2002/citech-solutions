"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/config/motion";
import { NAV } from "@/config/nav";

export function MobileMenu({
  open,
  onNavigate,
}: {
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-x-0 top-[4.5625rem] bottom-0 z-50 overflow-y-auto border-t border-line bg-paper md:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
        >
          <ul className="shell py-8 flex flex-col">
            {NAV.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                className="border-b border-line"
              >
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="display-md block py-5"
                >
                  {item.label}
                </Link>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}