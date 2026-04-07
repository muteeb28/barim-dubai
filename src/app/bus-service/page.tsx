import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";

const features = [
  "GPS Tracked Buses",
  "Trained Drivers & Bus Attendants",
  "Air-Conditioned & Clean Buses",
  "CCTV & Safety Monitoring",
  "On-Time Pick & Drop",
];

export default function BusServicePage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Admissions</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">🚌 School Bus Service</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container className="max-w-2xl">
            <Text muted className="mb-8 text-lg">
              We provide a safe, reliable, and comfortable transportation service ensuring
              students reach school on time every day.
            </Text>
            <ul className="mb-10 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-5 py-4">
                  <span className="text-[var(--brand-secondary)]">✔</span>
                  <span className="font-medium text-[var(--brand-primary)]">{f}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-full bg-[var(--brand-secondary)] text-white">
                <a href="#">Apply for Bus Service</a>
              </Button>
              <Button asChild variant="outline" className="rounded-full border-[var(--brand-card-border)]">
                <a href="tel:+97125573639">📞 Contact Transport</a>
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
