import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const programmes = [
  { title: "Early Years", grades: "KG1 – KG2", desc: "Play-based learning focusing on literacy, numeracy, creativity, and social development.", img: "/images/life/kg-1.jpg" },
  { title: "Primary School", grades: "Grades 1–5", desc: "Strong academic foundations with confidence-building and critical thinking.", img: "/images/events/1.avif" },
  { title: "Middle School", grades: "Grades 6–8", desc: "Encouraging independent learning, leadership, and subject-based understanding.", img: "/images/events/2.avif" },
  { title: "Secondary School", grades: "Grades 9–12", desc: "Prepares students for higher education and future careers through advanced academics, critical thinking, leadership development, and exam-focused learning.", img: "/images/events/3.avif" },
];

export default function ProgramsPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Academics</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Our Academic Programmes</Heading>
          <Text light className="mt-3 max-w-xl">Designed to inspire learning at every stage.</Text>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {programmes.map((p) => (
                <div key={p.title} className="group overflow-hidden rounded-2xl border border-[var(--brand-card-border)] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={p.img} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 25vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--brand-primary)]/70 to-transparent" />
                    <div className="absolute bottom-0 p-4">
                      <p className="font-bold text-white">{p.title}</p>
                      <p className="text-xs text-white/70">{p.grades}</p>
                    </div>
                  </div>
                  <div className="p-5">
                    <Text muted size="sm">{p.desc}</Text>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
