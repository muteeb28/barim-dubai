import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";

const cols = {
  "Who We Are": [
    { label: "About School", href: "/about" },
    { label: "Principal Message", href: "/principal" },
    { label: "School History", href: "/history" },
    { label: "Academic Calendar", href: "/calendar" },
  ],
  Academics: [
    { label: "Curriculum", href: "/curriculum" },
    { label: "Kindergarten", href: "/kindergarten" },
    { label: "Elementary", href: "/elementary" },
    { label: "Middle School", href: "/middle-school" },
    { label: "High School", href: "/high-school" },
  ],
  Admissions: [
    { label: "Admission Process", href: "/admissions" },
    { label: "Tuition Fees", href: "/fees" },
    { label: "Bus Service", href: "/bus-service" },
    { label: "Virtual Centre", href: "/virtual-admission" },
    { label: "Withdrawal", href: "/withdrawal" },
  ],
  Parents: [
    { label: "School Timings", href: "/timings" },
    { label: "Fee Structure", href: "/fees" },
    { label: "Events & Notice", href: "/events" },
    { label: "Contact Office", href: "/contact" },
  ],
};

const socials = [
  { label: "Facebook", icon: "f", href: "#" },
  { label: "Instagram", icon: "in", href: "#" },
  { label: "YouTube", icon: "▶", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--brand-primary)] text-white">
      {/* Top strip */}
      <div className="border-b border-white/8">
        <Container className="py-12">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="mb-5 flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/20">
                  <Image
                    src="/images/logo/logo.png"
                    alt="Baraem Al Ain Logo"
                    fill
                    className="object-cover"
                    sizes="44px"
                  />
                </div>
                <div>
                  <p className="text-[14px] font-bold leading-tight text-white">Baraem Al Ain</p>
                  <p className="text-[11px] text-white/45">Private School · Baniyas</p>
                </div>
              </Link>
              <p className="mb-5 text-[13px] leading-relaxed text-white/50">
                Inspiring excellence through quality education since our founding in Baniyas, UAE.
              </p>
              {/* Contact */}
              <div className="mb-5 space-y-2 text-[12px] text-white/50">
                <p>📍 Baniyas, Abu Dhabi, UAE</p>
                <p>📞 +971 2 XXX XXXX</p>
                <p>✉️ info@baraemalain.ae</p>
              </div>
              {/* Socials */}
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/8 text-[11px] font-bold text-white/60 transition-colors hover:bg-[var(--brand-secondary)] hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(cols).map(([title, items]) => (
              <div key={title}>
                <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">
                  {title}
                </p>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="text-[13px] text-white/50 transition-colors hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Bottom bar */}
      <Container className="py-5">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[12px] text-white/35">
            © {new Date().getFullYear()} Baraem Al Ain Private School. All rights reserved.
          </p>
          <div className="flex gap-5 text-[12px] text-white/35">
            <Link href="/privacy" className="hover:text-white/70">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/70">Terms of Use</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
