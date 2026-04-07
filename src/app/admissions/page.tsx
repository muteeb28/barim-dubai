import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";

const steps = [
  { num: "01", icon: "📝", title: "Submit Application", desc: "Fill out the online admission form with all required documents and student information." },
  { num: "02", icon: "🎓", title: "Assessment", desc: "Student assessment and interaction with our academic team to determine the right grade placement." },
  { num: "03", icon: "💬", title: "Parent Interview", desc: "Meeting with parents to discuss the curriculum, school values, and expectations." },
];

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Admissions</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Admission Process</Heading>
          <Text light className="mt-3 max-w-xl">Simple steps to join our school.</Text>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.num} className="relative rounded-2xl border border-[var(--brand-card-border)] bg-white p-8 shadow-sm">
                  <span className="absolute right-6 top-6 text-5xl font-extrabold text-[var(--brand-bg-alt)]">{s.num}</span>
                  <div className="mb-4 text-4xl">{s.icon}</div>
                  <h3 className="mb-2 text-lg font-bold text-[var(--brand-primary)]">{s.title}</h3>
                  <Text muted size="sm">{s.desc}</Text>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild size="lg" className="rounded-full bg-[var(--brand-secondary)] px-8 text-white hover:bg-[var(--brand-secondary-light)]">
                <Link href="#">Apply Now</Link>
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
