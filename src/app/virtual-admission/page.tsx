import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";

export default function VirtualAdmissionPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Admissions</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Virtual Admission Centre</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container className="max-w-xl text-center">
            <div className="rounded-2xl border border-[var(--brand-card-border)] bg-white p-12 shadow-sm">
              <div className="mb-6 text-6xl">🚀</div>
              <Heading as="h2" className="mb-4">Coming Soon</Heading>
              <Text muted className="mb-8">
                We&apos;re working on an exciting virtual admission experience. You&apos;ll be able to
                complete your entire application journey online — from enquiry to enrolment.
              </Text>
              <Button asChild className="rounded-full bg-[var(--brand-secondary)] text-white">
                <Link href="/admissions">Start Admission Process</Link>
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
