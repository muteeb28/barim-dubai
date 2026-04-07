import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";

const stages = [
  { title: "Early Years", grades: "KG1 – KG2", desc: "Play-based learning focused on creativity, social skills, and foundational literacy and numeracy.", icon: "🌱" },
  { title: "Primary School", grades: "Grades 1–5", desc: "Strong academic foundation with inquiry-based and experiential learning across core subjects.", icon: "📖" },
  { title: "Middle School", grades: "Grades 6–8", desc: "Critical thinking, STEM integration, and real-world problem solving with subject specialisation.", icon: "🔬" },
  { title: "Senior School", grades: "Grades 9–12", desc: "Advanced subjects, leadership skills, university preparation, and global readiness.", icon: "🎓" },
];

export default function CurriculumPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Academics</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Our Curriculum</Heading>
          <Text light className="mt-3 max-w-xl">A balanced approach to academic excellence and character building.</Text>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {stages.map((s) => (
                <Card key={s.title} className="text-center">
                  <div className="mb-4 text-4xl">{s.icon}</div>
                  <h3 className="mb-1 text-lg font-bold text-[var(--brand-primary)]">{s.title}</h3>
                  <p className="mb-3 text-xs font-semibold text-[var(--brand-secondary)]">{s.grades}</p>
                  <Text muted size="sm">{s.desc}</Text>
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
