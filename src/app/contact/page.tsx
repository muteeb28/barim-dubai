import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Parents</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Contact School Office</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container className="max-w-xl">
            <div className="rounded-2xl border border-[var(--brand-card-border)] bg-white p-8 shadow-sm">
              <div className="mb-6 text-4xl">🏫</div>
              <Heading as="h2" className="mb-6">School Office</Heading>
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-5 py-4">
                  <span className="text-xl">🕐</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]">Office Hours</p>
                    <p className="font-medium text-[var(--brand-primary)]">7:00 AM – 2:30 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-5 py-4">
                  <span className="text-xl">📞</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]">Phone</p>
                    <p className="font-medium text-[var(--brand-primary)]">+971 25573639</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-5 py-4">
                  <span className="text-xl">✉️</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]">Email</p>
                    <p className="font-medium text-[var(--brand-primary)]">info@baraemabudhabi.ae</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-[var(--brand-bg-alt)] px-5 py-4">
                  <span className="text-xl">📍</span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)]">Location</p>
                    <p className="font-medium text-[var(--brand-primary)]">Baniyas, Abu Dhabi, UAE</p>
                  </div>
                </div>
              </div>
              <Button asChild className="mt-6 w-full rounded-full bg-[var(--brand-secondary)] text-white">
                <a href="tel:+97125573639">📞 Call Office Now</a>
              </Button>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
