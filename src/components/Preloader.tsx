"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center"
        >
          <div className="relative">
            {/* HAMZA KHAN */}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="font-bebas text-7xl sm:text-9xl tracking-wide"
            >
              <motion.span
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-block text-white"
              >
                HAMZA
              </motion.span>
              <motion.span
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="inline-block text-accent ml-4 sm:ml-6"
              >
                KHAN
              </motion.span>
            </motion.div>

            {/* Progress Bar with glow */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.6, duration: 1.5, ease: "easeInOut" }}
              className="absolute -bottom-4 left-0 right-0 h-[2px] bg-accent origin-left"
              style={{ boxShadow: "0 0 20px #00D4FF, 0 0 40px #00D4FF" }}
            />

            {/* Glow Effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ delay: 0.8, duration: 1.5, repeat: 2 }}
              className="absolute inset-0 bg-accent/30 blur-3xl -z-10 glow-pulse"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
