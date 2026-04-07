"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "1,200+", label: "Students Enrolled" },
  { value: "80+", label: "Qualified Teachers" },
  { value: "100%", label: "Parent Satisfaction" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col overflow-hidden bg-[var(--brand-primary)]">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.avif"
          alt="Baraem Al Ain School Campus"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark gradient overlay — matches Univaze dark hero */}
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--brand-primary)]/90 via-[var(--brand-primary)]/75 to-[var(--brand-primary)]/50" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 items-center pt-[72px]">
        <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="max-w-[680px] py-20 md:py-28">
            {/* Tag line */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-2"
            >
              <span className="h-[2px] w-8 rounded-full bg-[var(--brand-accent)]" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[var(--brand-accent)]">
                Baraem Al Ain Private School · Baniyas, UAE
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-5xl font-extrabold leading-[1.08] tracking-tight text-white md:text-6xl lg:text-7xl"
            >
              Inspiring Young
              <br />
              <span className="text-[var(--brand-accent)]">Minds</span> for a
              <br />
              Brighter Future
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mb-10 max-w-[520px] text-lg leading-relaxed text-white/70"
            >
              A world-class learning environment designed to inspire confidence,
              creativity, and academic success — meeting international standards
              in the heart of Baniyas.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="flex flex-wrap gap-3"
            >
              <Button
                asChild
                size="lg"
                className="rounded-full bg-[var(--brand-secondary)] px-7 text-[15px] font-semibold text-white hover:bg-[var(--brand-secondary-light)]"
              >
                <Link href="/admissions">Apply for Admission</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-white/10 px-7 text-[15px] font-semibold text-white backdrop-blur-sm hover:bg-white/20"
              >
                <Link href="/about">Explore School</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats bar — Univaze signature element */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="relative z-10 border-t border-white/10 bg-white/10 backdrop-blur-md"
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-6 py-5 text-center">
                <p className="text-2xl font-extrabold text-white md:text-3xl">{stat.value}</p>
                <p className="mt-0.5 text-[12px] font-medium uppercase tracking-wider text-white/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
