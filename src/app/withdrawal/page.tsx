import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const steps = [
  { icon: "📝", title: "Submit Request", desc: "Parent submits the withdrawal application form to the school office." },
  { icon: "📄", title: "Document Review", desc: "School verifies all required documents submitted by the parent." },
  { icon: "💰", title: "Fee Clearance", desc: "All outstanding dues and fees must be cleared before proceeding." },
  { icon: "✅", title: "Approval", desc: "School management reviews and approves the withdrawal request." },
  { icon: "🎓", title: "Certificate Issued", desc: "Transfer certificate and relevant documents are issued to the student." },
];

export default function WithdrawalPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Admissions</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Student Withdrawal Process</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container className="max-w-2xl">
            <div className="space-y-0">
              {steps.map((s, i) => (
                <div key={s.title} className="flex gap-5">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand-primary)] text-xl text-white shadow">
                      {s.icon}
                    </div>
                    {i < steps.length - 1 && <div className="w-0.5 flex-1 bg-[var(--brand-card-border)]" />}
                  </div>
                  <div className="pb-8 pt-2">
                    <p className="mb-1 font-bold text-[var(--brand-primary)]">{s.title}</p>
                    <Text muted size="sm">{s.desc}</Text>
                  </div>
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
