"use client";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/sections/Footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";

const feeData = [
  { grade: "KG1",      t1: 3440, t2: 2580, t3: 2580, bus: 1475, uniform: 385, books: 210 },
  { grade: "KG2",      t1: 3914, t2: 2936, t3: 2935, bus: 1475, uniform: 385, books: 230 },
  { grade: "Grade 1",  t1: 4104, t2: 3078, t3: 3078, bus: 1475, uniform: 385, books: 790 },
  { grade: "Grade 2",  t1: 4332, t2: 3249, t3: 3249, bus: 1475, uniform: 385, books: 830 },
  { grade: "Grade 3",  t1: 4560, t2: 3420, t3: 3420, bus: 1475, uniform: 385, books: 850 },
  { grade: "Grade 4",  t1: 4598, t2: 3449, t3: 3448, bus: 1475, uniform: 385, books: 870 },
  { grade: "Grade 5",  t1: 4750, t2: 3563, t3: 5800, bus: 1475, uniform: 385, books: 860 },
  { grade: "Grade 6",  t1: 4978, t2: 3734, t3: 3562, bus: 1475, uniform: 385, books: 860 },
  { grade: "Grade 7",  t1: 4978, t2: 3734, t3: 3733, bus: 1475, uniform: 385, books: 950 },
  { grade: "Grade 8",  t1: 5016, t2: 3762, t3: 3733, bus: 1475, uniform: 385, books: 950 },
  { grade: "Grade 9",  t1: 5130, t2: 3848, t3: 3847, bus: 1475, uniform: 385, books: 970 },
  { grade: "Grade 10", t1: 5586, t2: 4190, t3: 4189, bus: 1475, uniform: 385, books: 1020 },
  { grade: "Grade 11", t1: 6441, t2: 4831, t3: 4830, bus: 1475, uniform: 385, books: 1120 },
  { grade: "Grade 12", t1: 6954, t2: 5216, t3: 5215, bus: 1475, uniform: 385, books: 1230 },
];

export default function FeesPage() {
  const [withBus, setWithBus] = useState(false);
  const [filter, setFilter] = useState("all");

  const rows = filter === "all" ? feeData : feeData.filter((r) => r.grade === filter);

  return (
    <>
      <Navbar />
      <div className="bg-[var(--brand-primary)] pt-[72px]">
        <Container className="py-16">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-[2px] w-6 rounded-full bg-[var(--brand-accent)]" />
            <span className="text-[12px] font-bold uppercase tracking-widest text-[var(--brand-accent)]">Admissions</span>
          </div>
          <Heading as="h1" light className="text-4xl md:text-5xl">Tuition Fees 2025–2026</Heading>
        </Container>
      </div>
      <main>
        <Section>
          <Container>
            {/* Controls */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border border-[var(--brand-card-border)] bg-white px-4 py-2 text-sm text-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-secondary)]"
              >
                <option value="all">All Grades</option>
                {feeData.map((r) => <option key={r.grade} value={r.grade}>{r.grade}</option>)}
              </select>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--brand-primary)]">
                <input type="checkbox" checked={withBus} onChange={(e) => setWithBus(e.target.checked)} className="h-4 w-4 accent-[var(--brand-secondary)]" />
                Include Bus Service
              </label>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-[var(--brand-card-border)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[var(--brand-primary)] text-white">
                    {["Grade","Term 1","Uniform","Books","Term 1 Total","Term 2","Term 3","Transport","Grand Total (AED)"].map((h) => (
                      <th key={h} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => {
                    const t1Total = r.t1 + r.uniform + r.books;
                    const transport = withBus ? r.bus : 0;
                    const grand = t1Total + r.t2 + r.t3 + transport;
                    return (
                      <tr key={r.grade} className={i % 2 === 0 ? "bg-white" : "bg-[var(--brand-bg-alt)]"}>
                        <td className="px-4 py-3 font-semibold text-[var(--brand-primary)]">{r.grade}</td>
                        <td className="px-4 py-3">AED {r.t1.toLocaleString()}</td>
                        <td className="px-4 py-3">AED {r.uniform.toLocaleString()}</td>
                        <td className="px-4 py-3">AED {r.books.toLocaleString()}</td>
                        <td className="px-4 py-3 font-semibold text-[var(--brand-secondary)]">AED {t1Total.toLocaleString()}</td>
                        <td className="px-4 py-3">AED {r.t2.toLocaleString()}</td>
                        <td className="px-4 py-3">AED {r.t3.toLocaleString()}</td>
                        <td className="px-4 py-3">{withBus ? `AED ${r.bus.toLocaleString()}` : "—"}</td>
                        <td className="px-4 py-3 font-bold text-[var(--brand-primary)]">AED {grand.toLocaleString()}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <Text muted size="sm" className="mt-4">
              Uniform and books are mandatory and charged once in Term 1. Transport fee is optional and subject to route availability.
            </Text>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
