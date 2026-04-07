"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const images = [
  { src: "/images/events/1.avif", alt: "School Event", span: "col-span-2 row-span-2" },
  { src: "/images/events/2.avif", alt: "School Activity" },
  { src: "/images/events/3.avif", alt: "Students" },
  { src: "/images/events/4.avif", alt: "Classroom" },
  { src: "/images/events/5.avif", alt: "Sports Day" },
  { src: "/images/events/6.avif", alt: "Science Fair" },
];

export function Gallery() {
  return (
    <Section alt>
      <Container>
        <div className="mb-12 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
              Campus Life
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
          </div>
          <Heading as="h2" className="mb-4">Life at Baraem Al Ain</Heading>
          <Text muted className="mx-auto max-w-md">
            A glimpse into the vibrant, enriching school life our students experience every day.
          </Text>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl ${
                i === 0 ? "col-span-2 row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "auto" : "1/1", minHeight: i === 0 ? "320px" : "160px" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-[var(--brand-primary)]/0 transition-all duration-300 group-hover:bg-[var(--brand-primary)]/30" />
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
