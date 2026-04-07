import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const values = [
  "Innovation in Learning — encouraging creativity, problem-solving and modern learning approaches.",
  "Continuous Excellence — inspiring students to strive for high standards in everything they do.",
  "Learning for Life — promoting curiosity, self-growth and a lifelong love for knowledge.",
  "Global Awareness — helping students understand the world and become responsible global citizens.",
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Who We Are</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">About Our School</Heading>
        </Container>
      </div>

      <main>
        <Section>
          <Container>
            <div className="mx-auto max-w-3xl">
              <Heading as="h2" className="mb-4">Welcome to Baraem Al Ain School — Baniyas</Heading>
              <div className="mb-6 h-1 w-14 rounded-full bg-[var(--brand-accent)]" />
              <Text muted className="mb-6 text-lg leading-relaxed">
                At Baraem Al-Ain Private School, our mission is to provide the highest quality of
                education to our students while fostering a safe and nurturing learning environment.
                Our teachers are dedicated to their profession and are committed to helping students
                reach their full potential.
              </Text>
              <Text muted className="mb-10">
                We offer an engaging curriculum that focuses on the development of core skills such
                as critical thinking, problem-solving, communication, collaboration, and creativity.
                We also strive to instill a strong sense of cultural understanding and respect for
                diversity and inclusion. We are committed to preparing our students for a successful
                future and helping them become responsible, contributing members of society.
              </Text>

              <Heading as="h3" className="mb-4">Our Core Values</Heading>
              <ul className="space-y-3">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-secondary)]" />
                    <Text muted>{v}</Text>
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
