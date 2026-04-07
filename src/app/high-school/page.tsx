import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const subjects = ["Advanced Mathematics","Physics","Chemistry","Biology","Computer Science","English Literature","Arabic","Career Guidance","Islamic Studies","Physical Education"];

export default function HighSchoolPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Academics</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">High School</Heading>
          <Text light className="mt-3">Grades 9–12 · University preparation</Text>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid gap-12 lg:grid-cols-2">
              <div>
                <Heading as="h2" className="mb-4">Secondary Education</Heading>
                <div className="mb-6 h-1 w-14 rounded-full bg-[var(--brand-accent)]" />
                <Text muted className="mb-4">Our High School programme prepares students for higher education and future careers through advanced academics, critical thinking, leadership development, and exam-focused learning.</Text>
                <Text muted>By graduation, our students are confident, compassionate, and ready to contribute to society as responsible global citizens.</Text>
              </div>
              <div>
                <Heading as="h3" className="mb-4">Subjects Offered</Heading>
                <div className="grid grid-cols-2 gap-2">
                  {subjects.map((s) => (
                    <div key={s} className="flex items-center gap-2 rounded-xl bg-[var(--brand-bg-alt)] px-4 py-3 text-sm font-medium text-[var(--brand-primary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-secondary)]" />{s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
