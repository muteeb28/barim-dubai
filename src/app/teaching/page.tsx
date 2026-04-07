import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Card } from "@/components/ui/card";

const approaches = [
  { icon: "🖥️", title: "Smart Classrooms", desc: "Digital boards and modern teaching tools for better understanding and engagement." },
  { icon: "📚", title: "Interactive Learning", desc: "Hands-on activities and student-centered learning methods that make lessons memorable." },
  { icon: "👩‍🏫", title: "Qualified Teachers", desc: "Experienced and certified teachers guiding every student toward their full potential." },
];

const curriculum = [
  { level: "Primary", grades: "Grades 1–5", subjects: ["English", "Mathematics", "Science", "Arabic"] },
  { level: "Middle School", grades: "Grades 6–8", subjects: ["Physics", "Chemistry", "ICT", "Social Studies"] },
  { level: "High School", grades: "Grades 9–12", subjects: ["Advanced Math", "Biology", "Computer Science", "Career Guidance"] },
];

export default function TeachingPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Academics</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Teaching &amp; Learning</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="mb-16 grid gap-6 sm:grid-cols-3">
              {approaches.map((a) => (
                <Card key={a.title} className="text-center">
                  <div className="mb-4 text-4xl">{a.icon}</div>
                  <h3 className="mb-2 text-lg font-bold text-[var(--brand-primary)]">{a.title}</h3>
                  <Text muted size="sm">{a.desc}</Text>
                </Card>
              ))}
            </div>

            <Heading as="h2" className="mb-8">Our Curriculum by Level</Heading>
            <div className="grid gap-5 sm:grid-cols-3">
              {curriculum.map((c) => (
                <div key={c.level} className="overflow-hidden rounded-2xl border border-[var(--brand-card-border)]">
                  <div className="bg-[var(--brand-primary)] px-6 py-4">
                    <p className="font-bold text-white">{c.level}</p>
                    <p className="text-xs text-white/60">{c.grades}</p>
                  </div>
                  <ul className="divide-y divide-[var(--brand-card-border)] bg-white">
                    {c.subjects.map((s) => (
                      <li key={s} className="px-6 py-3 text-sm text-[var(--brand-primary)]">{s}</li>
                    ))}
                  </ul>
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
