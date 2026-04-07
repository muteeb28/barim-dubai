import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

export function PageShell({ 
  title, 
  subtitle, 
  children 
}: { 
  title: string; 
  subtitle?: string; 
  children?: React.ReactNode; 
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] pt-32 pb-16">
        <Section className="bg-transparent">
          <Container className="flex flex-col items-center text-center">
            <Heading as="h1" className="mb-4 text-4xl font-extrabold text-[var(--brand-primary)] md:text-5xl">
              {title}
            </Heading>
            {subtitle && (
              <Text muted className="mb-8 max-w-2xl text-lg">
                {subtitle}
              </Text>
            )}
            <div className="w-full max-w-4xl">
              {children}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
