import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const timings = [
  { grade: "Kindergarten", time: "7:45 AM – 2:45 PM" },
  { grade: "Grades 1–5", time: "7:45 AM – 2:45 PM" },
  { grade: "Grades 6–8", time: "7:45 AM – 2:55 PM" },
  { grade: "Grades 9–12", time: "7:45 AM – 3:00 PM" },
  { grade: "Friday (PreK – Grade 12)", time: "7:45 AM – 12:00 PM", highlight: true },
];

export default function TimingsPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Parents</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">School Timings</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container className="max-w-2xl">
            <div className="overflow-hidden rounded-2xl border border-[var(--brand-card-border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--brand-primary)] text-white">
                    <th className="px-6 py-4 text-left font-semibold">Grade</th>
                    <th className="px-6 py-4 text-left font-semibold">Timing</th>
                  </tr>
                </thead>
                <tbody>
                  {timings.map((t, i) => (
                    <tr key={t.grade} className={t.highlight ? "bg-[var(--brand-secondary)]/10" : i % 2 === 0 ? "bg-white" : "bg-[var(--brand-bg-alt)]"}>
                      <td className={`px-6 py-4 font-medium ${t.highlight ? "text-[var(--brand-secondary)]" : "text-[var(--brand-primary)]"}`}>{t.grade}</td>
                      <td className="px-6 py-4 text-[var(--brand-primary)]">{t.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
