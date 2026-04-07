"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";

const highlights = [
  { icon: "🎓", label: "International Curriculum" },
  { icon: "🔬", label: "Modern Science Labs" },
  { icon: "🏃", label: "Sports & Activities" },
  { icon: "🌐", label: "Bilingual Education" },
];

export function About() {
  return (
    <Section>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative h-[420px] overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(11,31,58,0.18)] md:h-[500px]">
              <Image
                src="/images/school-front.jpg"
                alt="Baraem Al Ain School Building"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating accent card */}
            <div className="absolute -bottom-6 -right-4 rounded-2xl border border-[var(--brand-card-border)] bg-white p-5 shadow-[0_8px_30px_rgba(11,31,58,0.12)] md:-right-8">
              <p className="text-3xl font-extrabold text-[var(--brand-secondary)]">15+</p>
              <p className="text-[12px] font-medium text-[var(--brand-muted)]">Years of Excellence</p>
            </div>
            {/* Gold accent dot */}
            <div className="absolute -left-3 -top-3 h-14 w-14 rounded-full bg-[var(--brand-accent)]/20" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
          >
            {/* Section label */}
            <div className="mb-4 flex items-center gap-2">
              <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
                About the School
              </span>
            </div>

            <Heading as="h2" className="mb-5">
              Shaping Future Leaders Through Excellence
            </Heading>

            <Text muted className="mb-4">
              Baraem Al Ain Private School was established with a strong commitment
              to academic excellence and holistic development. Building on a proud
              legacy of quality education, the school continues to nurture young
              minds through a balanced curriculum.
            </Text>
            <Text muted className="mb-8">
              Modern teaching methods and a caring learning environment that meets
              international standards ensure every child reaches their full potential
              — academically, socially, and personally.
            </Text>

            {/* Highlights grid */}
            <div className="mb-8 grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-4 py-3"
                >
                  <span className="text-xl">{h.icon}</span>
                  <span className="text-[13px] font-semibold text-[var(--brand-primary)]">{h.label}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                className="rounded-full bg-[var(--brand-primary)] px-6 text-white hover:bg-[var(--brand-primary-dark)]"
              >
                <Link href="/about">Learn More</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-[var(--brand-card-border)] px-6 text-[var(--brand-primary)] hover:bg-[var(--brand-bg-alt)]"
              >
                <Link href="/admissions">Admissions</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
