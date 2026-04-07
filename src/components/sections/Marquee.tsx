"use client";

import { motion } from "motion/react";

const items = [
  "Your Potential",
  "Foundation Success",
  "Meets Innovation",
  "Inspiring Minds",
  "Academic Excellence",
  "World-Class Education",
  "Unmatched Opportunities",
  "Trusted by Families",
];

export function Marquee() {
  // Duplicate for seamless loop
  const all = [...items, ...items];

  return (
    <div className="overflow-hidden bg-[#C8185A] py-3.5">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {all.map((item, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.12em] text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
