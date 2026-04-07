import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const values = [
  "Commitment to high-quality education and student success.",
  "Focus on a safe, supportive, and inspiring learning environment.",
  "Emphasis on modern teaching methods and holistic development.",
  "Encouraging curiosity, creativity, and lifelong learning.",
  "Building strong values, responsibility, and respect among students.",
  "Strengthening communication between school, parents, and the community.",
  "Dedicated to continuous improvement and academic excellence.",
];

export default function PrincipalPage() {
  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Who We Are</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Welcome Message From Principal</Heading>
        </Container>
      </div>

      <main>
        <Section>
          <Container>
            <div className="grid items-start gap-12 lg:grid-cols-3">
              {/* Principal image */}
              <div className="flex flex-col items-center gap-4 lg:col-span-1">
                <div className="relative h-80 w-64 overflow-hidden rounded-2xl shadow-lg">
                  <Image src="/images/principal.png" alt="Principal MS AMANY MUSTAFA ALNAGGAR" fill className="object-cover object-top" sizes="256px" />
                </div>
                <div className="text-center">
                  <p className="font-bold text-[var(--brand-primary)]">MS AMANY MUSTAFA ALNAGGAR</p>
                  <p className="text-sm text-[var(--brand-muted)]">Principal</p>
                  <p className="text-sm text-[var(--brand-muted)]">Baraem Al Ain Private School</p>
                </div>
              </div>

              {/* Message */}
              <div className="lg:col-span-2">
                <Heading as="h2" className="mb-2">Welcome to Baraem Al Ain School — Baniyas</Heading>
                <div className="mb-6 h-1 w-14 rounded-full bg-[var(--brand-accent)]" />
                <div className="space-y-4">
                  <Text muted>
                    Being part of the Baraem Al Ain community is a true privilege. I am honored to
                    lead such a dedicated team of educators and to welcome every family that chooses
                    our school.
                  </Text>
                  <Text muted>
                    At Baraem Al Ain Private School, our community of students, staff, and families
                    is built on trust, support, and genuine care. When children feel encouraged and
                    valued, they gain the confidence to explore, learn, and grow.
                  </Text>
                  <Text muted>
                    Our school is committed to strong academic achievement, character development,
                    and holistic learning. Along with a high-quality curriculum, we offer enriching
                    programs that nurture creativity, problem-solving, and personal growth.
                  </Text>
                  <Text muted>
                    From the early years onward, our students develop curiosity, independence, and a
                    love for learning. We help them build resilience, positive attitudes, and the
                    skills needed to thrive in an ever-changing world.
                  </Text>
                  <Text muted>
                    Baraem Al Ain Private School is more than a place of learning — it is a
                    welcoming community where every child is supported to reach their full potential.
                    We invite you to visit us and experience our school environment firsthand.
                  </Text>
                  <Text muted className="font-semibold">
                    Warm regards,<br />
                    MS AMANY MUSTAFA ALNAGGAR<br />
                    Principal — Baraem Al Ain Private School, Baniyas, Abu Dhabi
                  </Text>
                </div>
              </div>
            </div>

            {/* Core values */}
            <div className="mt-16 rounded-2xl bg-[var(--brand-bg-alt)] p-8">
              <Heading as="h3" className="mb-6">Our Core Values</Heading>
              <ul className="grid gap-3 sm:grid-cols-2">
                {values.map((v) => (
                  <li key={v} className="flex items-start gap-3">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-secondary)]" />
                    <Text muted size="sm">{v}</Text>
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
