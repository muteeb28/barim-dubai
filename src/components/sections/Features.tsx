"use client";

import { motion } from "motion/react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const features = [
  {
    icon: "📚",
    title: "Quality Education",
    description: "Modern curriculum with experienced teachers focused on student growth and academic excellence.",
    color: "bg-blue-50",
    iconBg: "bg-blue-100",
  },
  {
    icon: "🏫",
    title: "Modern Facilities",
    description: "Safe classrooms, digital learning tools, science labs, and dedicated activity spaces.",
    color: "bg-teal-50",
    iconBg: "bg-teal-100",
  },
  {
    icon: "🌍",
    title: "Holistic Development",
    description: "Academic excellence combined with sports, arts, and character-building programmes.",
    color: "bg-amber-50",
    iconBg: "bg-amber-100",
  },
  {
    icon: "🤝",
    title: "Caring Community",
    description: "A warm, inclusive environment where every student feels valued and supported.",
    color: "bg-purple-50",
    iconBg: "bg-purple-100",
  },
  {
    icon: "🎓",
    title: "Qualified Teachers",
    description: "Dedicated educators with international experience committed to student success.",
    color: "bg-green-50",
    iconBg: "bg-green-100",
  },
  {
    icon: "🌟",
    title: "International Standards",
    description: "Curriculum aligned with UAE Ministry of Education and international benchmarks.",
    color: "bg-rose-50",
    iconBg: "bg-rose-100",
  },
];

export function Features() {
  return (
    <Section alt>
      <Container>
        {/* Section header */}
        <div className="mb-14 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
              Why Choose Us
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
          </div>
          <Heading as="h2" className="mb-4">
            Why Choose Baraem Al Ain School?
          </Heading>
          <Text muted className="mx-auto max-w-[500px]">
            We provide a world-class learning environment designed to inspire
            confidence, creativity, and academic success.
          </Text>
        </div>

        {/* Cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
            >
              <Card className="h-full">
                {/* Icon */}
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${f.iconBg}`}>
                  <span className="text-2xl" role="img" aria-label={f.title}>{f.icon}</span>
                </div>
                <h3 className="mb-2 text-[17px] font-bold text-[var(--brand-primary)]">{f.title}</h3>
                <Text muted size="sm">{f.description}</Text>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
