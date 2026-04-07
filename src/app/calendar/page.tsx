import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const events = [
  { date: "January 1", event: "New Year Public Holiday" },
  { date: "January 5", event: "Term 2 for Students & Staff Starts" },
  { date: "February 11–13", event: "Mid Term Break 2 for Students & Staff" },
  { date: "March 9–13", event: "End-of-Term 2 Assessment — Term 2 Ends" },
  { date: "March 16–26", event: "Eid al-Fitr / Spring Break for Students & Staff" },
  { date: "March 30", event: "Term 3 for Students & Staff Starts" },
  { date: "May 25–29", event: "Mid Term Break 3 — Day of Arafat — Eid Al Adha" },
  { date: "June 16", event: "Islamic New Year" },
  { date: "June 24", event: "End-of-Term 3 Assessment Opens" },
  { date: "July 3", event: "Academic Year for Students Ends" },
  { date: "July 6 – August 21", event: "Summer Break for Students & Staff" },
];

export default function CalendarPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Who We Are</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Academic Calendar 2026–2027</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            <Text muted className="mb-8">
              Please note that dates of Islamic Holidays and UAE Public Holidays are subject to
              moon sighting and may change.
            </Text>
            <div className="overflow-hidden rounded-2xl border border-[var(--brand-card-border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--brand-primary)] text-white">
                    <th className="px-6 py-4 text-left font-semibold">Date</th>
                    <th className="px-6 py-4 text-left font-semibold">Event</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((e, i) => (
                    <tr key={e.date} className={i % 2 === 0 ? "bg-white" : "bg-[var(--brand-bg-alt)]"}>
                      <td className="px-6 py-4 font-medium text-[var(--brand-secondary)] whitespace-nowrap">{e.date}</td>
                      <td className="px-6 py-4 text-[var(--brand-primary)]">{e.event}</td>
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
