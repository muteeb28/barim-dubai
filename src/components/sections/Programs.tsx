"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const programs = [
  {
    id: "01",
    title: "Kindergarten",
    subtitle: "Early Years Foundation",
    href: "/kindergarten",
    description:
      "A nurturing environment where young learners develop foundational skills through play-based learning, creativity, and exploration.",
    tags: ["Ages 3–5", "Play-Based", "Bilingual"],
  },
  {
    id: "02",
    title: "Elementary School",
    subtitle: "Primary Education",
    href: "/elementary",
    description:
      "Building core academic skills in literacy, numeracy, science, and social studies through engaging, hands-on learning experiences.",
    tags: ["Grades 1–5", "Core Subjects", "STEM"],
  },
  {
    id: "03",
    title: "Middle School",
    subtitle: "Intermediate Education",
    href: "/middle-school",
    description:
      "Developing critical thinking, independence, and subject depth as students prepare for the challenges of secondary education.",
    tags: ["Grades 6–8", "Critical Thinking", "Arts"],
  },
  {
    id: "04",
    title: "High School",
    subtitle: "Secondary Education",
    href: "/high-school",
    description:
      "Rigorous academic preparation for university and career pathways, with a focus on leadership, research, and global citizenship.",
    tags: ["Grades 9–12", "University Prep", "Leadership"],
  },
];

export function Programs() {
  const [open, setOpen] = useState<string>("01");

  return (
    <Section>
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-2">
          {/* Left — text */}
          <div className="lg:sticky lg:top-28">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
                Academic Programs
              </span>
            </div>
            <Heading as="h2" className="mb-5">
              Academic and
              <br />
              <span className="text-[var(--brand-secondary)]">Program</span>
            </Heading>
            <Text muted className="mb-8 max-w-[420px]">
              From early years through secondary education, our programmes are
              designed to challenge, inspire, and prepare every student for
              success in a rapidly changing world.
            </Text>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "98%", label: "Pass Rate" },
                { value: "NO.1", label: "In Baniyas" },
                { value: "2.5M+", label: "Learning Hours" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-[var(--brand-primary)] px-4 py-5 text-center"
                >
                  <p className="text-xl font-extrabold text-white">{s.value}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-white/55">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — accordion */}
          <div className="flex flex-col gap-2">
            {programs.map((prog) => {
              const isOpen = open === prog.id;
              return (
                <div
                  key={prog.id}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[var(--brand-secondary)] bg-[var(--brand-primary)] shadow-[0_8px_30px_rgba(11,31,58,0.18)]"
                      : "border-[var(--brand-card-border)] bg-white hover:border-[var(--brand-secondary)]/40"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? "" : prog.id)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-[13px] font-bold tabular-nums ${
                          isOpen ? "text-[var(--brand-accent)]" : "text-[var(--brand-muted)]"
                        }`}
                      >
                        {prog.id}
                      </span>
                      <div>
                        <p
                          className={`text-[15px] font-bold ${
                            isOpen ? "text-white" : "text-[var(--brand-primary)]"
                          }`}
                        >
                          {prog.title}
                        </p>
                        <p
                          className={`text-[12px] ${
                            isOpen ? "text-white/55" : "text-[var(--brand-muted)]"
                          }`}
                        >
                          {prog.subtitle}
                        </p>
                      </div>
                    </div>
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--brand-accent)] text-[var(--brand-primary)]"
                          : "bg-[var(--brand-bg-alt)] text-[var(--brand-muted)]"
                      }`}
                    >
                      <svg
                        className={`h-4 w-4 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6">
                          <p className="mb-4 text-sm leading-relaxed text-white/70">
                            {prog.description}
                          </p>
                          <div className="mb-5 flex flex-wrap gap-2">
                            {prog.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold text-white/80"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={prog.href}
                            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[var(--brand-accent)] hover:underline"
                          >
                            Learn More
                            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
