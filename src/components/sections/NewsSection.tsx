"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Badge } from "@/components/ui/badge";

const news = [
  {
    category: "Achievement",
    title: "Science Fair 2025 — Winners Announced",
    description: "Students showcased outstanding projects at this year's annual science fair, demonstrating creativity and critical thinking.",
    date: "March 2025",
    href: "/events",
  },
  {
    category: "Facilities",
    title: "New Digital Learning Lab Opens",
    description: "Baraem Al Ain has launched a state-of-the-art digital learning lab equipped with the latest technology.",
    date: "February 2025",
    href: "/events",
  },
  {
    category: "Admissions",
    title: "Enrolment Open for 2025–2026",
    description: "Enrollment for the upcoming academic year is now open. Apply early to secure your child's place.",
    date: "January 2025",
    href: "/admissions",
  },
];

export function NewsSection() {
  return (
    <Section>
      <Container>
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
              <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
                Latest Updates
              </span>
            </div>
            <Heading as="h2">News &amp; Announcements</Heading>
          </div>
          <Link
            href="/events"
            className="shrink-0 text-[13px] font-semibold text-[var(--brand-secondary)] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Card className="flex h-full flex-col">
                <div className="mb-4 flex items-center justify-between">
                  <Badge variant="muted">{item.category}</Badge>
                  <span className="text-[12px] text-[var(--brand-muted)]">{item.date}</span>
                </div>
                <h3 className="mb-2 text-[16px] font-bold leading-snug text-[var(--brand-primary)]">
                  {item.title}
                </h3>
                <Text muted size="sm" className="mb-5 flex-1">
                  {item.description}
                </Text>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--brand-secondary)] hover:underline"
                >
                  Read more
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
