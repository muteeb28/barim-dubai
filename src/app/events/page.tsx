import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const events = [
  { title: "School Reopens After Winter Break", description: "Classes will resume on 10th February for all grades.", date: "2026-02-10" },
  { title: "Parent-Teacher Meeting", description: "PTM will be held in the main hall from 9 AM to 1 PM.", date: "2026-02-18" },
  { title: "Annual Sports Day", description: "Students will participate in various sports activities and competitions.", date: "2026-02-25" },
];

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">School</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Events &amp; Notice Board</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((e) => (
                <Card key={e.title}>
                  <Badge variant="muted" className="mb-3">{e.date}</Badge>
                  <h3 className="mb-2 text-[16px] font-bold text-[var(--brand-primary)]">{e.title}</h3>
                  <Text muted size="sm">{e.description}</Text>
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
