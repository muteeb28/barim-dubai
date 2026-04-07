"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-[var(--brand-primary)] py-20 md:py-28">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg-2.webp"
          alt="School campus"
          fill
          className="object-cover object-center opacity-20"
          sizes="100vw"
        />
      </div>

      {/* Decorative circles */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--brand-secondary)]/15" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[var(--brand-accent)]/10" aria-hidden="true" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[640px] text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
              Admissions Open
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
          </div>

          <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
            Knowledge Meets Opportunity
            <br />
            <span className="text-[var(--brand-accent)]">Begin Your Journey</span>
          </h2>

          <p className="mb-10 text-lg leading-relaxed text-white/65">
            Join hundreds of families who trust Baraem Al Ain School to shape
            their children&apos;s future. Admissions for 2025–2026 are now open.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="min-w-48 rounded-full bg-[var(--brand-secondary)] px-8 text-[15px] font-semibold text-white hover:bg-[var(--brand-secondary-light)]"
            >
              <Link href="/admissions">Apply for Admission</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-w-48 rounded-full border-white/25 bg-white/8 px-8 text-[15px] font-semibold text-white hover:bg-white/15"
            >
              <Link href="/virtual-admission">Virtual Tour</Link>
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
