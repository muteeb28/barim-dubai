import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const timeline = [
  {
    label: "Establishment",
    content: "Baraem Al Ain Private School was established in 1985, providing educational services following the UAE Ministry of Education curriculum from Grade 1 to Grade 12.",
  },
  {
    label: "Curriculum",
    content: "The school follows the UAE Ministry of Education (MOE) curriculum, offering a structured and nationally recognized academic framework from Kindergarten (KG) through Grade 12.",
  },
  {
    label: "Modern Facilities",
    content: "Today Baraem Al Ain Private School provides a range of modern facilities to support both academic learning and extracurricular growth.",
  },
];

const facilities = [
  "Well-Equipped Classrooms — Spacious and technology-enhanced learning spaces designed for different age groups.",
  "Science & Computer Labs — Dedicated labs to support hands-on learning and ICT skills development.",
  "Library — A resource-rich library that encourages reading and independent learning.",
  "Sports Facilities — Outdoor and indoor sports areas including football, athletics, and other activities.",
  "Swimming Pool — A pool facility that supports physical education and aquatic skills.",
  "Playgrounds & Recreation — Safe and engaging play areas for primary and younger students.",
  "After-School Activities — Programs in arts, music, fitness and more to develop varied interests beyond academics.",
];

export default function HistoryPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Who We Are</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Our School History</Heading>
        </Container>
      </div>

      <main>
        <Section>
          <Container>
            {/* Timeline */}
            <div className="mb-16 space-y-0">
              {timeline.map((item, i) => (
                <div key={item.label} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--brand-secondary)] text-sm font-bold text-white">
                      {i + 1}
                    </div>
                    {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-[var(--brand-card-border)]" />}
                  </div>
                  <div className="pb-10">
                    <p className="mb-1 text-[13px] font-bold uppercase tracking-widest text-[var(--brand-secondary)]">{item.label}</p>
                    <Text muted>{item.content}</Text>
                  </div>
                </div>
              ))}
            </div>

            {/* Facilities */}
            <div className="rounded-2xl bg-[var(--brand-bg-alt)] p-8">
              <Heading as="h3" className="mb-6">Our Facilities</Heading>
              <ul className="grid gap-3 sm:grid-cols-2">
                {facilities.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-accent)]" />
                    <Text muted size="sm">{f}</Text>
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
