"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/" },
  {
    label: "Who We Are",
    children: [
      { label: "About School", href: "/about" },
      { label: "Principal Message", href: "/principal" },
      { label: "School History", href: "/history" },
      { label: "Academic Calendar", href: "/calendar" },
    ],
  },
  {
    label: "Academics",
    children: [
      { label: "Curriculum", href: "/curriculum" },
      { label: "Kindergarten", href: "/kindergarten" },
      { label: "Elementary School", href: "/elementary" },
      { label: "Middle School", href: "/middle-school" },
      { label: "High School", href: "/high-school" },
      { label: "Teaching & Learning", href: "/teaching" },
      { label: "Programs", href: "/programs" },
    ],
  },
  {
    label: "Admissions",
    children: [
      { label: "Admission Process", href: "/admissions" },
      { label: "Bus Service", href: "/bus-service" },
      { label: "Tuition Fees", href: "/fees" },
      { label: "Withdrawal Process", href: "/withdrawal" },
      { label: "Virtual Centre", href: "/virtual-admission" },
    ],
  },
  {
    label: "Parents",
    children: [
      { label: "School Timings", href: "/timings" },
      { label: "Fee Structure", href: "/fees" },
      { label: "Contact Office", href: "/contact" },
    ],
  },
  { label: "Events", href: "/events" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white shadow-[0_2px_20px_rgba(11,31,58,0.10)]"
          : "bg-white/95 backdrop-blur-sm"
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full border-2 border-[var(--brand-card-border)]">
              <Image
                src="/images/logo/logo.png"
                alt="Baraem Al Ain School Logo"
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-[15px] font-bold leading-tight text-[var(--brand-primary)]">
                Baraem Al Ain
              </p>
              <p className="text-[11px] text-[var(--brand-muted)]">Private School · Baniyas</p>
            </div>
          </Link>

          <div className="flex-1" />

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-bg-alt)] hover:text-[var(--brand-secondary)]">
                    {item.label}
                    <svg className="h-3 w-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute left-1/2 top-full mt-1 min-w-52 -translate-x-1/2 rounded-xl border border-[var(--brand-card-border)] bg-white p-1.5 shadow-[0_8px_30px_rgba(11,31,58,0.12)]"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block rounded-lg px-3.5 py-2 text-[13px] text-[var(--brand-muted)] transition-colors hover:bg-[var(--brand-bg-alt)] hover:text-[var(--brand-secondary)]"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href!}
                  className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-[var(--brand-primary)] transition-colors hover:bg-[var(--brand-bg-alt)] hover:text-[var(--brand-secondary)]"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <Button
            asChild
            className="hidden rounded-full bg-[var(--brand-secondary)] px-5 text-[13px] font-semibold text-white hover:bg-[var(--brand-secondary-light)] lg:inline-flex"
          >
            <Link href="/admissions">Apply Now</Link>
          </Button>

          {/* Hamburger */}
          <button
            aria-label="Toggle navigation menu"
            className="flex flex-col items-center justify-center gap-[5px] p-2 lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className={cn("block h-[2px] w-5 rounded-full bg-[var(--brand-primary)] transition-all duration-300", mobileOpen && "translate-y-[7px] rotate-45")} />
            <span className={cn("block h-[2px] w-5 rounded-full bg-[var(--brand-primary)] transition-all duration-300", mobileOpen && "opacity-0")} />
            <span className={cn("block h-[2px] w-5 rounded-full bg-[var(--brand-primary)] transition-all duration-300", mobileOpen && "-translate-y-[7px] -rotate-45")} />
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[var(--brand-card-border)] bg-white lg:hidden"
          >
            <Container className="py-4">
              <nav className="flex flex-col gap-0.5">
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.label} className="mb-1">
                      <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[var(--brand-muted)]">
                        {item.label}
                      </p>
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-5 py-2 text-sm text-[var(--brand-primary)] hover:bg-[var(--brand-bg-alt)] hover:text-[var(--brand-secondary)]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <Link
                      key={item.label}
                      href={item.href!}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--brand-primary)] hover:bg-[var(--brand-bg-alt)] hover:text-[var(--brand-secondary)]"
                    >
                      {item.label}
                    </Link>
                  )
                )}
                <div className="mt-3 border-t border-[var(--brand-card-border)] pt-3">
                  <Button asChild className="w-full rounded-full bg-[var(--brand-secondary)] text-white">
                    <Link href="/admissions" onClick={() => setMobileOpen(false)}>Apply Now</Link>
                  </Button>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
