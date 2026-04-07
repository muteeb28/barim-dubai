"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const images = [
  { src: "/images/life/carousel-1.avif", alt: "Events at Baraem Al Ain" },
  { src: "/images/life/carousel-2.avif", alt: "School Activities" },
  { src: "/images/life/carousel-3.avif", alt: "Student Life" },
  { src: "/images/life/carousel-4.avif", alt: "School Events" },
  { src: "/images/life/carousel-5.avif", alt: "Campus Life" },
  { src: "/images/life/carousel-6.avif", alt: "School Celebrations" },
];

const CARD_W = 300;   // px — visible card width
const GAP    = 20;    // px — gap between cards
const STEP   = CARD_W + GAP;
const INTERVAL = 3000;

export function ImageCarousel() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const advance = () => setActive((i) => (i + 1) % images.length);

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(advance, INTERVAL);
  };

  useEffect(() => {
    timerRef.current = setInterval(advance, INTERVAL);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const offset = -active * STEP;

  return (
    <Section alt>
      <Container>
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">
              Campus Life
            </span>
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-secondary)]" />
          </div>
          <Heading as="h2" className="mb-3">
            Events at Baraem Al Ain Private School
          </Heading>
          <Text muted className="mx-auto max-w-md">
            A glimpse into the vibrant school life our students experience every day.
          </Text>
        </div>

        {/* Carousel track */}
        <div className="overflow-hidden">
          <motion.div
            className="flex"
            animate={{ x: offset }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            style={{ gap: GAP }}
          >
            {images.map((img, i) => {
              const isActive = i === active;
              return (
                <motion.div
                  key={img.src}
                  animate={{
                    scale: isActive ? 1.08 : 0.92,
                    boxShadow: isActive
                      ? "0 20px 40px rgba(11,31,58,0.28)"
                      : "0 6px 16px rgba(11,31,58,0.10)",
                  }}
                  transition={{ duration: 0.35 }}
                  onClick={() => { setActive(i); restart(); }}
                  className="relative shrink-0 cursor-pointer overflow-hidden rounded-2xl"
                  style={{ width: CARD_W, height: 220 }}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="300px"
                    loading={i < 2 ? "eager" : "lazy"}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Dots */}
        <div className="mt-6 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => { setActive(i); restart(); }}
              aria-label={`Go to image ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-6 bg-[var(--brand-secondary)]"
                  : "w-2 bg-[var(--brand-card-border)]"
              }`}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
