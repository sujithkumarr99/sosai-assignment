"use client";

import { Button } from "@/components/ui/button"; // or your shadcn button path
import { motion } from "framer-motion";
import clsx from "clsx";

export default function HoverButton({ children, className = "", ...props }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold shadow-md transition-all",
        "bg-gradient-to-r from-indigo-600 to-violet-500 text-white",
        "hover:brightness-110 hover:shadow-lg",
        "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400",
        className
      )}
      {...props}
    >
      <span className="transform-gpu transition-transform group-hover:-translate-y-0.5">
        {children}
      </span>
    </motion.button>
  );
}
