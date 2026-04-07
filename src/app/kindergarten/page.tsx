import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";

const activities = [
  { icon: "🎨", title: "Creative Arts", desc: "Drawing, coloring, and craft activities that spark imagination." },
  { icon: "🏃", title: "Outdoor Play", desc: "Healthy games and physical activity for growing bodies." },
  { icon: "🔢", title: "Learning Fun", desc: "Numbers, alphabets, and puzzles that make learning enjoyable." },
];

export default function KindergartenPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Academics</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Kindergarten</Heading>
          <Text light className="mt-3">KG1 – KG2 · Ages 3–5</Text>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <Heading as="h2" className="mb-4">About Our Kindergarten</Heading>
                <div className="mb-6 h-1 w-14 rounded-full bg-[var(--brand-accent)]" />
                <Text muted className="mb-4">
                  We provide a safe and creative environment where children learn, grow, and explore
                  through fun activities. Our goal is to build strong foundations for a bright future.
                </Text>
                <Text muted>
                  Our kindergarten programme focuses on play-based learning, developing literacy,
                  numeracy, creativity, and social skills in a nurturing bilingual environment.
                </Text>
              </div>
              <div className="relative h-72 overflow-hidden rounded-2xl shadow-lg">
                <Image src="/images/life/kg-1.jpg" alt="Kindergarten students" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>

            <div className="mt-16 grid gap-5 sm:grid-cols-3">
              {activities.map((a) => (
                <Card key={a.title} className="text-center">
                  <div className="mb-3 text-4xl">{a.icon}</div>
                  <h3 className="mb-2 font-bold text-[var(--brand-primary)]">{a.title}</h3>
                  <Text muted size="sm">{a.desc}</Text>
                </Card>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
